"""Graba cada frase de frases.json con Piper (sin internet) en snd/voz/*.mp3 y escribe snd/voz/lista.json.
Solo graba las que faltan. Uso: python herramientas/voz.py <modelo.onnx>"""
import sys, json, hashlib, subprocess, warnings
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
warnings.filterwarnings('ignore')
RAIZ = Path(__file__).resolve().parent.parent
DEST = RAIZ / 'snd' / 'voz'
_v = None

def nombre(t): return hashlib.md5(t.encode('utf-8')).hexdigest()[:10]

def iniciar(modelo):
    global _v
    import onnxruntime as ort
    from piper import PiperVoice
    _v = PiperVoice.load(modelo)
    # un hilo por proceso: si no, cada proceso usa todos los núcleos y se estorban
    o = ort.SessionOptions()
    o.intra_op_num_threads = o.inter_op_num_threads = 1
    _v.session = ort.InferenceSession(modelo, sess_options=o, providers=['CPUExecutionProvider'])

def grabar(t):
    import numpy as np, imageio_ffmpeg
    from piper import SynthesisConfig
    texto = t.replace('—', ' ').strip()
    if texto[-1] not in '.!?…': texto += '.'
    partes = list(_v.synthesize(texto, syn_config=SynthesisConfig(length_scale=1.15)))
    sr = partes[0].sample_rate
    pausa = np.zeros(int(sr * .22), np.float32)
    a = np.concatenate([x for p in partes for x in (p.audio_float_array, pausa)])
    fuerte = np.flatnonzero(np.abs(a) > .01)
    if not len(fuerte): return t
    a = a[max(0, fuerte[0] - int(sr * .04)):fuerte[-1] + int(sr * .12)]
    a = (a / np.abs(a).max() * .9 * 32767).astype('<i2')
    tmp = DEST / (nombre(t) + '.tmp')
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-',
                    '-b:a', '40k', '-f', 'mp3', str(tmp)], input=a.tobytes(), check=True)
    tmp.replace(DEST / (nombre(t) + '.mp3'))

if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    frases = json.loads((RAIZ / 'herramientas' / 'frases.json').read_text(encoding='utf-8'))
    faltan = [t for t in frases if not (DEST / (nombre(t) + '.mp3')).exists()]
    with ProcessPoolExecutor(8, initializer=iniciar, initargs=(sys.argv[1],)) as ex:
        mudas = [t for t in ex.map(grabar, faltan, chunksize=8) if t]
    (DEST / 'lista.json').write_text(json.dumps({t: nombre(t) for t in frases if t not in mudas}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(len(faltan), 'grabadas;', 'sin sonido:', mudas)
