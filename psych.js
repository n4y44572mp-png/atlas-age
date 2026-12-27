const PSY_VERBAL=[
 ['Sinónimo de «efímero»','Pasajero','Duradero','Inmenso','Seguro','Efímero describe algo de poca duración.'],
 ['Antónimo de «exhaustivo»','Incompleto','Minucioso','Detallado','Total','Exhaustivo implica un examen completo.'],
 ['Sinónimo de «diligente»','Aplicado','Indolente','Incierto','Tardío','Diligente indica cuidado y prontitud.'],
 ['Antónimo de «escaso»','Abundante','Limitado','Breve','Pequeño','Abundante expresa una cantidad grande.'],
 ['Libro es a biblioteca como cuadro es a…','Galería','Editorial','Imprenta','Carpintería','La relación es objeto y lugar de colección.'],
 ['Termómetro es a temperatura como reloj es a…','Tiempo','Distancia','Masa','Volumen','Ambos instrumentos miden la magnitud indicada.'],
 ['Médico es a hospital como docente es a…','Escuela','Juzgado','Puerto','Fábrica','La relación es profesión y lugar habitual de trabajo.'],
 ['La oficina abre a las 9 y cierra a las 14. ¿Cuánto permanece abierta?','5 horas','4 horas','6 horas','7 horas','14 menos 9 es 5 horas.'],
 ['Un aviso dice que solo se atiende con cita. Ana no tiene cita. ¿Qué se deduce?','No cumple la condición indicada','Tiene cita automática','La oficina está cerrada','Ya fue atendida','El aviso exige cita y Ana carece de ella.'],
 ['Todos los expedientes del lote están numerados. El expediente X pertenece al lote. ¿Qué se deduce?','X está numerado','X está cerrado','X está duplicado','X está archivado','La propiedad se aplica a todos los elementos del lote.'],
 ['Antónimo de «explícito»','Implícito','Manifiesto','Expreso','Claro','Lo implícito se deduce sin expresarse directamente.'],
 ['Sinónimo de «inmediato»','Inminente','Remoto','Lejano','Incierto','En un sentido temporal próximo, inmediato se aproxima a inminente.']
];
const PSY_EXTRA=[
 ['Sinónimos','Sinónimo de «austero»','Sobrio','Excesivo','Ornamentado','Ruidoso','Austero significa sobrio o sin adornos innecesarios.'],
 ['Sinónimos','Sinónimo de «nítido»','Claro','Confuso','Oscuro','Impreciso','Nítido y claro expresan distinción perceptible.'],
 ['Sinónimos','Sinónimo de «aplazar»','Posponer','Adelantar','Concluir','Repetir','Aplazar consiste en dejar para más tarde.'],
 ['Sinónimos','Sinónimo de «pertinente»','Oportuno','Inadecuado','Ajeno','Inútil','Pertinente indica que viene al caso.'],
 ['Sinónimos','Sinónimo de «tenaz»','Persistente','Inconstante','Pasivo','Indiferente','La tenacidad implica persistencia.'],
 ['Sinónimos','Sinónimo de «lacónico»','Conciso','Prolijo','Repetitivo','Extenso','Lacónico describe una expresión breve.'],
 ['Sinónimos','Sinónimo de «dócil»','Manejable','Rebelde','Hostil','Rígido','Dócil describe facilidad para dejarse dirigir.'],
 ['Sinónimos','Sinónimo de «veraz»','Sincero','Engañoso','Falso','Dubitable','Veraz indica que se ajusta a la verdad.'],
 ['Sinónimos','Sinónimo de «paulatino»','Gradual','Súbito','Instantáneo','Brusco','Paulatino ocurre poco a poco.'],
 ['Sinónimos','Sinónimo de «oneroso»','Costoso','Gratuito','Ligero','Breve','Oneroso implica carga o coste.'],
 ['Antónimos','Antónimo de «íntegro» referido a algo completo','Incompleto','Entero','Completo','Total','Incompleto indica que falta alguna parte.'],
 ['Antónimos','Antónimo de «transitorio»','Permanente','Pasajero','Temporal','Breve','Permanente se opone a temporal.'],
 ['Antónimos','Antónimo de «nítido»','Confuso','Claro','Preciso','Definido','Confuso se opone a claramente distinguible.'],
 ['Antónimos','Antónimo de «dócil»','Rebelde','Manso','Sumiso','Flexible','Rebelde se opone a dócil.'],
 ['Antónimos','Antónimo de «aumentar»','Disminuir','Incrementar','Elevar','Ampliar','Disminuir expresa reducción.'],
 ['Antónimos','Antónimo de «explícito»','Implícito','Expreso','Manifiesto','Claro','Implícito se deduce sin expresión directa.'],
 ['Antónimos','Antónimo de «precario»','Estable','Inseguro','Frágil','Incierto','Estable se opone a precario en el sentido de poco seguro.'],
 ['Antónimos','Antónimo de «provisional»','Definitivo','Temporal','Interino','Transitorio','Definitivo se opone a provisional.'],
 ['Antónimos','Antónimo de «omitir»','Incluir','Excluir','Suprimir','Silenciar','Incluir se opone a dejar algo fuera.'],
 ['Antónimos','Antónimo de «flexible» aplicado a una norma','Rígida','Adaptable','Maleable','Dúctil','Una norma rígida admite poca adaptación.'],
 ['Analogías','Páginas es a libro como teclas es a…','Teclado','Pantalla','Cable','Ratón','En ambos casos se relacionan partes y conjunto.'],
 ['Analogías','Municipio es a ayuntamiento como provincia es a…','Diputación','Ministerio','Congreso','Comisión','Se compara una entidad con su órgano de gobierno habitual.'],
 ['Analogías','Pintor es a pincel como escritor es a…','Pluma','Lienzo','Museo','Marco','La relación es profesión e instrumento.'],
 ['Analogías','Kilómetro es a distancia como litro es a…','Volumen','Tiempo','Masa','Temperatura','Cada unidad mide la magnitud indicada.'],
 ['Analogías','Lunes es a semana como enero es a…','Año','Día','Hora','Minuto','Se compara una parte temporal con el período que la contiene.'],
 ['Analogías','Prólogo es a libro como introducción es a…','Texto','Teclado','Archivo vacío','Lector','Prólogo e introducción presentan una obra o texto.'],
 ['Analogías','Pregunta es a respuesta como problema es a…','Solución','Duda','Tema','Inicio','La respuesta atiende una pregunta y la solución resuelve un problema.'],
 ['Analogías','Editorial es a libro como discográfica es a…','Disco','Pincel','Biblioteca','Librería','La relación es entidad que publica y producto.'],
 ['Analogías','Archivo es a documentos como hemeroteca es a…','Publicaciones periódicas','Instrumentos musicales','Medicamentos','Herramientas','Se relaciona una colección organizada con su contenido.'],
 ['Analogías','Ayer es a pasado como mañana es a…','Futuro','Presente','Duración','Hora','Se relaciona cada expresión temporal con su orientación.'],
 ['Comprensión verbal','Un aviso permite entregar documentos hasta el viernes inclusive. ¿Qué indica?','El viernes aún se admiten','El jueves es el último día','El lunes siguiente se admiten','No existe plazo','Inclusive incluye el viernes en el período.'],
 ['Comprensión verbal','Un texto afirma que solo las solicitudes firmadas serán admitidas. Una solicitud fue admitida. ¿Qué condición cumple según el texto?','Está firmada','Está aprobada definitivamente','Ha sido pagada','Se presentó en papel','La firma es condición necesaria de admisión según la frase.'],
 ['Comprensión verbal','Una oficina abre todos los días excepto domingos. Hoy está cerrada y no hay festivo ni otra excepción. ¿Qué día es?','Domingo','Lunes','Jueves','Sábado','La única excepción indicada es el domingo.'],
 ['Comprensión verbal','El informe recomienda revisar el archivo si faltan datos. Faltan datos. ¿Qué recomienda?','Revisar el archivo','Borrar los datos','Cerrar la oficina','Publicar sin revisión','Se aplica la condición explícita de la recomendación.'],
 ['Comprensión verbal','El correo dice que el informe será enviado después de la reunión. La reunión aún no ha comenzado. ¿Qué se deduce?','El envío previsto aún no corresponde','El informe ya fue enviado necesariamente','La reunión fue cancelada','El informe no existe','La secuencia sitúa el envío después de la reunión.'],
 ['Comprensión verbal','Una nota indica que los originales se conservan y las copias se distribuyen. ¿Qué se distribuye?','Las copias','Los originales','Ambos siempre','Ningún documento','La nota reserva los originales y distribuye las copias.'],
 ['Comprensión verbal','El texto afirma que algunos expedientes están cerrados. ¿Permite concluir que todos lo están?','No','Sí necesariamente','Solo si son diez','Solo si son nuevos','Algunos no implica todos.'],
 ['Comprensión verbal','Un aviso señala que la cita es necesaria pero no suficiente para acceder. ¿Basta tener cita?','No','Sí siempre','No hace falta cita','Solo en domingo','Una condición necesaria no garantiza por sí sola el acceso.']
];
function makePsy(){
 const out=[];
 function add(kind,txt,answer,wrong,reason){
  let options=[String(answer),...wrong.map(String)];
  if(new Set(options).size!==4)return;
  out.push({id:'psy-'+out.length,kind,text:txt,options,correct:0,reason,wrong:options.slice(1).map(x=>'No se obtiene con los pasos indicados.'),unit:'psicotecnicos',ref:null});
 }
 function nums(n){return [n+2,n-1,n+4]}
 const abc='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
 for(let i=1;i<=60;i++){
  let a=i+2,d=2+i%5,seq=[a,a+d,a+2*d,a+3*d],v=a+4*d;
  add('Series numéricas','Serie '+seq.join(', ')+', ¿qué sigue?',v,nums(v),'La diferencia constante es '+d+'. Se suma a '+seq[3]+' y resulta '+v+'.');
  let s=i%12,step=1+i%3,letters=[0,1,2,3].map(j=>abc[s+j*step]),ans=abc[s+4*step];
  add('Series alfabéticas','Usa el alfabeto español con Ñ. Serie '+letters.join(', ')+', ¿qué sigue?',ans,[abc[s+4*step+1],abc[s+4*step-1],abc[s+4*step+2]],'Se avanza '+step+' posición o posiciones en cada paso del alfabeto.');
  let base=100+20*i,rate=[5,10,15,20,25][i%5],val=base*rate/100;
  add('Porcentajes','¿Cuánto es el '+rate+' % de '+base+'?',val,nums(val),'Multiplica '+base+' por '+rate+' y divide entre 100. El resultado es '+val+'.');
  let k=i+2;
  add('Proporciones','Si '+(3*k)+' cuadernos cuestan '+(6*k)+' euros, ¿cuánto cuestan '+(5*k)+' al mismo precio unitario?',10*k,nums(10*k),'Cada cuaderno cuesta 2 euros. Multiplica 2 por '+(5*k)+'.');
  let x=i+5,y=2*x+3;
  add('Cálculo','Calcula ('+x+' × 2) + 3.',y,nums(y),'Primero multiplica '+x+' por 2 y después suma 3.');
  let seed=i*137+19,str='';
  for(let j=0;j<20;j++){seed=(seed*1664525+1013904223)>>>0;str+='ABC'[(seed>>>16)%3]}
  let n=[...str].filter(c=>c==='B').length;
  add('Atención','¿Cuántas letras B hay en '+str+'?',n,[n+1,n-1,n+2],'Separa la cadena en grupos de cinco y suma las B de cada grupo. El total es '+n+'.');
  let names=['Ana','Bruno','Celia','Diego','Elena','Félix','Gema','Hugo','Inés','Jorge','Lidia','Mario'];
  let aN=i%12,bN=(aN+1+Math.floor(i/12))%12,cN=(bN+1)%12;
  add('Lógica','En una fila '+names[aN]+' va antes que '+names[bN]+', y '+names[bN]+' antes que '+names[cN]+'. ¿Quién queda entre '+names[aN]+' y '+names[cN]+'?',names[bN],[names[aN],names[cN],names[(cN+1)%12]],'Las relaciones dadas ordenan a '+names[aN]+', '+names[bN]+' y '+names[cN]+'.');
  let a1=i+10,b1=i+12,c1=i+9;
  add('Organización de datos','En una tabla A='+a1+', B='+b1+', C='+c1+'. ¿Qué fila tiene el mayor valor?','B',['A','C','Las tres'],'Compara los tres valores. '+b1+' es el mayor.');
 }
 PSY_VERBAL.forEach((v,i)=>add(i<7?'Vocabulario y analogías':'Comprensión verbal',v[0],v[1],v.slice(2,5),v[5]));
 PSY_EXTRA.forEach(v=>add(v[0],v[1],v[2],v.slice(3,6),v[6]));
 for(let i=1;i<=35;i++){
  let d=1+i%4,start=i+1,seq=[start,start+d,start+3*d,start+6*d],ans=start+10*d;
  add('Series numéricas','Serie de diferencias crecientes '+seq.join(', ')+', ¿qué sigue?',ans,[ans+1,ans-d,ans+2*d],'Las diferencias son '+d+', '+(2*d)+' y '+(3*d)+'. Sigue '+(4*d)+', que da '+ans+'.');
  let b=i+1,r=2+i%3,s=[b,b*r,b*r*r];
  add('Series numéricas','Serie '+s.join(', ')+', ¿qué sigue?',b*r*r*r,[b*r*r*r+1,b*r*r*r-1,b*r*r*r+r],'Cada término se multiplica por '+r+'.');
 }
 return out;
}
