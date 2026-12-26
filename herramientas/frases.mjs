// Junta todas las frases que dice el juego (leídas de index.html) y las escribe en herramientas/frases.json.
// Uso: node herramientas/frases.mjs && python herramientas/voz.py <modelo.onnx>
import fs from 'node:fs';
const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error('no encuentro '+a);return h.slice(i,j)};
const code='const rnd=()=>0,pick=a=>a[0],shuffle=a=>a;class Image{};\n'+cut('/* ---------- datos','/* ---------- estado guardado')+cut('const EMOJI_FONT','function sceneURL')+cut('const PUZ=[','const pzSrc')
 +cut('const INSTR=','/* ---------- música')+cut('const TECHNO=','// ritmo de fondo')+cut('const CUENTOS=[','const SCBG=')+cut('const frases=','// fin frases')
 +'return {LET,WORDS,COLS,SHAPES,SCOL,LEVELS,ANIMALS,HOUSE,GAMES,PUZ,INSTR,TECHNO,CUENTOS,RACES,pasosDe,LLUVIA,introLluvia,malP,frases}';
const D=new Function(code)();
const S=new Set(),cap=s=>s[0].toUpperCase()+s.slice(1);
const add=(...t)=>t.forEach(x=>D.frases(x).forEach(f=>S.add(f)));
add('¡Hola! ¿A qué jugamos?','¡Felicitaciones!','¡Fiesta!','Casi.');
for(let n=10;n<=300;n+=10)add(`¡Llegaste a ${n} estrellas!`);
Object.values(D.GAMES).forEach(g=>add(g.t));
for(const [n,w] of Object.values(D.LET))add(`¿Dónde está la ${n}?`,`La ${n}, de ${w}.`,`Esa es la ${n}.`,`Busca la ${n}.`,`Ahora busca la ${n}.`,`${n}.`);
for(const w of D.WORDS)add(`¿Cómo empieza ${w.w}?`,`¿Dónde dice ${w.w}?`,`${w.s.join(', ')}. ${w.w}.`);
add('¿Cuántos hay? Tócalos para contar.','Cuenta otra vez.');
for(let n=1;n<=10;n++)add(String(n),`${n}.`,`Son ${n}.`,`Ese es el ${n}.`,`Busca el ${n}.`,`Ahora busca el ${n}.`);
add('¡Ahora suena el piano!','¡Tecno!','¡Ritmo tecno! Toca las teclas encima del ritmo.','¡Tocaste toda la canción!','Sube y baja la escalera','Vamos a tocar Estrellita','Vamos a tocar El corderito');
D.INSTR.forEach(x=>add(`¡Ahora las teclas suenan como ${x[2]}!`));D.TECHNO.forEach(x=>add(`Ahora suena ${x[2]}.`));
for(const c of D.COLS)add(`¿De qué color es ${c[3]}?`,`¿Dónde está el ${c[0]}?`,`${cap(c[3])} es de color ${c[0]}.`,`${cap(c[0])}, como ${c[3]}.`,`Ese es el ${c[0]}.`);
const ese=x=>x.a==='la'?'Esa es la':x.a==='las'?'Esas son las':'Ese es el';
for(const s of D.SHAPES){add(`¿Dónde está ${s.a} ${s.n}?`,`${cap(s.a)} ${s.n}. ${s.f}`,`${ese(s)} ${s.n}.`);for(const c of D.SCOL)add(`¿Dónde está ${s.a} ${s.n} ${s.a==='la'?c[1]:c[0]}?`)}
add('Esa forma sí, pero mira el color.');
for(const t of D.ANIMALS)add(`¿Quién hace ${t.s}?`,`¿Dónde está ${t.a} ${t.n}?`,`${cap(t.a)} ${t.n} hace ${t.s}.`,`${ese(t)} ${t.n}.`);
for(const t of D.HOUSE)add(t.u,`¿Dónde ${t.a==='las'?'están':'está'} ${t.a} ${t.n}?`,`${cap(t.a)} ${t.n}.`,`${ese(t)} ${t.n}.`);
add('¿Qué rompecabezas quieres armar? Toca una imagen.','Arma el rompecabezas. Elige una pieza y después su lugar. Arrastra cada pieza a su lugar.','Ahí no va. Mira bien el dibujo.');
D.PUZ.forEach(p=>add(p.cap));
add('¿Qué dibujo quieres ordenar? Toca una imagen.','Mira bien el dibujo. Ahora se desordena.','Mueve las fichas con las flechas. Toca una ficha al lado del hueco. Ordena el dibujo.','¡Ordenaste el dibujo!','¡Los números están en orden!','¡El dinosaurio pasea bajo el sol!','¡El gato mira el sol, la luna y las estrellas!');
add('Cuenta hacia atrás.','Atrapa los números en orden.','Atrapa las vocales en orden.','¿Quién va adelante?','¡Ganaste todos los niveles! ¡Eres un campeón!');
D.LEVELS.forEach((l,i)=>{add(`Pasaste el nivel ${i+1}.`);if(l.w)add(`Forma la palabra ${l.w}.`,`Formaste la palabra ${l.w}.`)});
add('¡A correr!','No, esa no es la respuesta.','No, ese no es.','No, esa no es.','¡Llegaste a la meta!','¡Ganaste todas las carreras!');
D.RACES.forEach(l=>{if(l.intro)add(l.intro);if(l.w)add(`Forma la palabra ${l.w}.`,`Formaste la palabra ${l.w}.`);D.pasosDe(l).forEach(p=>add(p.q,p.q2,p.bien))});
D.LLUVIA.forEach((l,i)=>{add(D.introLluvia(l),`Pasaste el nivel ${i+1}.`);if(l.w)add(`Formaste la palabra ${l.w}.`)});D.WORDS.forEach(w=>add(D.malP(w.w)));
add('Y colorín colorado, este cuento se ha acabado.');
for(const c of D.CUENTOS){
  add(`${c.t}.`,`Escuchaste el cuento ${c.t}.`);
  for(const [,t] of c.p){S.add(t);t.split(' ').forEach(w=>{const x=w.replace(/[¡!¿?.,:;…—]/g,'');if(x)S.add(x)})} // página entera y cada palabra
}
fs.writeFileSync(new URL('./frases.json',import.meta.url),JSON.stringify([...S],null,0));
console.log(S.size,'frases');
