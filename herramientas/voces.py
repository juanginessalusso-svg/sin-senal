"""Arma el cuaderno que genera las voces en una placa de video (por ejemplo, en Kaggle).

  python herramientas/voces.py cuaderno salida.ipynb     lo escribe con los diálogos del juego
  python herramientas/voces.py instala carpeta           pasa los audios generados a docs/voces

Modelo: Qwen3-TTS (Apache 2.0). Voces de referencia: español argentino de OpenSLR 61 (Google, CC BY-SA 4.0).
"""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
QUIEN = 'silvia directora rita nora doctora teo12 teo16 teo cliente ramiro osvaldo'.split()


def clave(s):
    h = 2166136261
    for c in s:
        h = ((h ^ ord(c)) * 16777619) & 0xffffffff
    d = ''
    while h:
        h, r = divmod(h, 36)
        d = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + d
    return d or '0'


def dialogos():
    t = (RAIZ / 'src' / 'capitulos.js').read_text(encoding='utf-8')
    lin = []
    for m in re.finditer(r"(?:\[|di\()\s*'(" + '|'.join(QUIEN) + r")',\s*([^\]]*)", t):
        r = m[2]
        if r.startswith("'"):
            lin.append((m[1], re.match(r"'([^']*)'", r)[1]))
        else:
            lin += [(m[1], x) for x in re.search(r"\?\s*'([^']*)'\s*:\s*'([^']*)'", r).groups()]
    return {clave(q + '|' + x): [q, x] for q, x in lin}


C1 = '''import subprocess, sys, os
os.environ['HF_HUB_DISABLE_XET']='1'; os.environ['HF_HUB_DOWNLOAD_TIMEOUT']='60'
print(subprocess.run([sys.executable,'-m','pip','install','-q','qwen-tts','transformers==4.57.3','faster-whisper','soundfile'],capture_output=True,text=True).stderr[-1500:])
print(subprocess.run('nvidia-smi -L',shell=True,capture_output=True,text=True).stdout)'''
C3 = '''# Un hablante argentino distinto para cada personaje, elegido por el tono de su voz
import io,glob,numpy as np,soundfile as sf,pyarrow.parquet as pq,collections,librosa
from huggingface_hub import snapshot_download
d=snapshot_download('ylacombe/google-argentinian-spanish',repo_type='dataset',allow_patterns=['male/*','female/*'])
def grupo(g):
    por=collections.defaultdict(list)
    for f in sorted(glob.glob(d+f'/{g}/*.parquet')):
        for r in pq.read_table(f).to_pylist():
            if len(por[r['speaker_id']])<60: por[r['speaker_id']].append((r['audio']['bytes'],r['text']))
    S={}
    for s,v in por.items():
        c=[]
        for b,t in v:
            x,sr=sf.read(io.BytesIO(b)); n=len(x)/sr
            if not 4.5<n<10: continue
            sn=20*np.log10(np.percentile(np.abs(x),95)/(np.percentile(np.abs(x),10)+1e-6)); c.append((sn,x,sr,t))
        if not c: continue
        c.sort(key=lambda a:-a[0]); m=[]
        for sn,x,sr,t in c[:6]:
            f0,_,_=librosa.pyin(librosa.resample(x,orig_sr=sr,target_sr=16000),fmin=60,fmax=420,sr=16000,frame_length=1024); f0=f0[~np.isnan(f0)]
            if len(f0)>20: m.append((np.std(12*np.log2(f0/np.median(f0))),np.median(f0),x,sr,t,sn))
        if not m: continue
        m.sort(key=lambda a:-a[0]); viva=m[0]  # la frase con más entonación
        S[s]=dict(f0=float(np.median([a[1] for a in m])),sn=float(viva[5]),x=viva[2],sr=viva[3],t=viva[4])
    return S
H={k:v for k,v in grupo('male').items() if v['f0']<170}; M={k:v for k,v in grupo('female').items() if v['f0']>155}  # algunos hablantes tienen mal medido el tono
def orden(S,n):
    l=sorted(S,key=lambda s:-S[s]['sn'])[:max(n,int(len(S)*.75))]; return sorted(l,key=lambda s:S[s]['f0'])
h,m=orden(H,4),orden(M,6); q=lambda l,p:l[round(p*(len(l)-1))]
E={'osvaldo':H[h[0]],'cliente':H[h[1]],'ramiro':H[h[len(h)//2]],'teo':H[h[-1]],'teo16':H[h[-1]],'directora':M[m[0]],'nora':M[q(m,.2)],'silvia':M[q(m,.4)],'doctora':M[q(m,.6)],'rita':M[q(m,.8)],'teo12':M[m[-1]]}
import json
for k,v in E.items(): sf.write(f'/kaggle/working/ref_{k}.wav',v['x']/np.abs(v['x']).max()*.9,v['sr']); print(k,round(v['f0']),'Hz',round(v['sn']),'dB',v['t'])
json.dump({k:v['t'] for k,v in E.items()},open('/kaggle/working/refs.json','w'))'''
C4 = r'''%%writefile /kaggle/working/gen.py
import sys,json,re,os,difflib,unicodedata,subprocess,time
G=int(sys.argv[1]); os.environ['CUDA_VISIBLE_DEVICES']=str(G)
os.environ['OMP_NUM_THREADS']='2'
import torch,librosa,numpy as np,soundfile as sf
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel
W='/kaggle/working/'; T=json.load(open(W+'textos.json')); R=json.load(open(W+'refs.json')); t0=time.time()
DICE=[(r'\brouter\b','rúter'),(r'\bmail\b','meil'),(r'\binternet\b','internet')]
def dice(s):
    for a,b in DICE: s=re.sub(a,b,s)
    return s
N=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
q=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cuda:0',dtype=torch.bfloat16,attn_implementation='sdpa')
wh=WhisperModel('large-v3-turbo',device='cuda',compute_type='int8_float16'); P={k:q.create_voice_clone_prompt(ref_audio=W+f'ref_{k}.wav',ref_text=R[k]) for k in R}
print(G,'modelos',round(time.time()-t0),flush=True)
def nota(x,sr,obj):
    s,_=wh.transcribe(librosa.resample(x,orig_sr=sr,target_sr=16000),language='es',beam_size=2,condition_on_previous_text=False); o=' '.join(a.text for a in s)
    n=difflib.SequenceMatcher(None,N(obj),N(o),autojunk=False).ratio(); y,_=librosa.effects.trim(x,top_db=35); d=len(y)/sr; e=len(obj)/15.5
    if not .55*e-.1<d<1.7*e+.7: n-=.3
    f0,_,_=librosa.pyin(librosa.resample(y,orig_sr=sr,target_sr=16000),fmin=60,fmax=450,sr=16000,frame_length=1024); f0=f0[~np.isnan(f0)]; viva=float(np.std(12*np.log2(f0/np.median(f0)))) if len(f0)>10 else 0
    return n,viva,d,o
ks=sorted(T,key=lambda k:(T[k][0],k)); por={}
for k in ks: por.setdefault(T[k][0],[]).append(k)
mios=[p for i,p in enumerate(sorted(por,key=lambda p:-len(por[p]))) if i%2==G]; best={}
def guarda(ks):
    for k in ks: subprocess.run(['ffmpeg','-v','error','-y','-i',f'/tmp/{k}.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,areverse,loudnorm=I=-17:TP=-2:LRA=11','-ar','44100','-ac','1','-b:a','80k',W+k+'.mp3'],check=True)
    json.dump(best,open(W+f'control_{G}.json','w'),ensure_ascii=False,indent=1)
for r in range(5):
    for p in mios:
        mejora=set()
        pend=[k for k in por[p] if r<3 or best[k]['n']<.9]
        for i in range(0,len(pend),6):
            b=pend[i:i+6]; torch.manual_seed(7+r*101+i); torch.cuda.manual_seed_all(7+r*101+i)
            ws,sr=q.generate_voice_clone(text=[dice(T[k][1]) for k in b],language=['Spanish']*len(b),voice_clone_prompt=P[p]*len(b),non_streaming_mode=True,do_sample=True,temperature=.85,top_p=.9,max_new_tokens=400)
            for k,x in zip(b,ws):
                x=np.asarray(x,dtype=np.float32); n,v,d,o=nota(x,sr,T[k][1]); pt=min(n,.95)+min(v,4.5)*.03  # entendible primero, con entonación después
                print(p,k,'r',r,round(n,2),'viva',round(v,1),'dur',round(d,1),flush=True)
                if k not in best or pt>best[k]['pt']: f=f'/tmp/{k}.wav'; sf.write(f,x,sr); best[k]=dict(pt=pt,n=n,viva=v,dur=d,oido=o,quien=p,texto=T[k][1]); mejora.add(k)
        guarda(mejora); print(G,'vuelta',r,p,'lista',round(time.time()-t0),'s',flush=True)
print(G,'fin',round(time.time()-t0),flush=True)'''
C5 = '''import subprocess,sys,threading,time
from huggingface_hub import snapshot_download
t0=time.time()
for m in ('Qwen/Qwen3-TTS-12Hz-1.7B-Base','mobiuslabsgmbh/faster-whisper-large-v3-turbo'): snapshot_download(m); print(m,round(time.time()-t0),'s',flush=True)
ps=[subprocess.Popen([sys.executable,'-u','/kaggle/working/gen.py',str(g)],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True) for g in range(2)]
def muestra(p):
    for l in p.stdout: print(l,end='',flush=True)
hs=[threading.Thread(target=muestra,args=(p,)) for p in ps]; [h.start() for h in hs]
lim=time.time()+5400  # si algo se cuelga, a la hora y media corta y guarda lo hecho
for p in ps:
    try: print('salida',p.wait(max(1,lim-time.time())),flush=True)
    except subprocess.TimeoutExpired: p.kill(); print('cortado por tiempo',flush=True)
[h.join(20) for h in hs]
print(subprocess.run('cd /kaggle/working && zip -q voces-juego.zip *.mp3 control_*.json ref_*.wav refs.json; ls -la *.zip',shell=True,capture_output=True,text=True).stdout)'''


def cuaderno(sal):
    T = dialogos()
    c2 = 'import json\nT=json.loads(r"""' + json.dumps(T, ensure_ascii=False, indent=0) + '""")\njson.dump(T,open("/kaggle/working/textos.json","w"),ensure_ascii=False)\nprint(len(T))'
    cel = lambda s: dict(cell_type='code', source=s, metadata={'trusted': True}, outputs=[], execution_count=None)
    meta = dict(kernelspec=dict(name='python3', display_name='Python 3', language='python'), language_info=dict(name='python'), kaggle=dict(accelerator='nvidiaTeslaT4', dataSources=[], isInternetEnabled=True, language='python', sourceType='notebook', isGpuEnabled=True))
    Path(sal).write_text(json.dumps(dict(metadata=meta, nbformat=4, nbformat_minor=4, cells=[cel(c) for c in (C1, c2, C3, C4, C5)]), ensure_ascii=False), encoding='utf-8')
    print(len(T), 'frases')


def instala(car):
    T, car, sal = dialogos(), Path(car), RAIZ / 'docs' / 'voces'
    falta = [k for k in T if not (car / (k + '.mp3')).exists()]
    if len(falta) == len(T):
        sys.exit('No hay audios en ' + str(car))
    for k in falta:  # esas quedan solo con texto
        print('Sin voz:', T.pop(k)[1])
    for f in sal.glob('*.mp3'):
        f.unlink()
    pasa = lambda k: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(car / (k + '.mp3')), '-map_metadata', '-1', '-ac', '1', '-b:a', '64k', str(sal / (k + '.mp3'))], check=True)
    with ThreadPoolExecutor(4) as p:
        list(p.map(pasa, T))
    (sal / 'voces.json').write_text(json.dumps({k: 1 for k in T}))
    print(len(T), 'voces')


{'cuaderno': cuaderno, 'instala': instala}[sys.argv[1]](sys.argv[2])
