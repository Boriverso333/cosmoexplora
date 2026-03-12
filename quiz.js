
const preguntas=[
{pregunta:"¿Cuál es el planeta más grande del Sistema Solar?",opciones:["Marte","Júpiter","Venus","Mercurio"],correcta:1},
{pregunta:"¿Cómo se llama nuestra galaxia?",opciones:["Andrómeda","Sombrero","Vía Láctea","Centaurus"],correcta:2},
{pregunta:"¿Qué planeta es conocido como el planeta rojo?",opciones:["Marte","Saturno","Urano","Neptuno"],correcta:0},
{pregunta:"¿Qué estrella está en el centro del Sistema Solar?",opciones:["Sirius","El Sol","Betelgeuse","Rigel"],correcta:1}
]

let preguntaActual=0
let puntaje=0

function mostrarPregunta(){
let p=preguntas[preguntaActual]
document.getElementById("pregunta").innerText=p.pregunta
let opcionesHTML=""
p.opciones.forEach((opcion,index)=>{
opcionesHTML+=`<div class="opcion" onclick="responder(${index})">${opcion}</div>`
})
document.getElementById("opciones").innerHTML=opcionesHTML
}

function responder(index){
if(index===preguntas[preguntaActual].correcta){ puntaje++ }
preguntaActual++
if(preguntaActual<preguntas.length){ mostrarPregunta() }
else{
document.getElementById("pregunta").innerText="Quiz terminado 🚀"
document.getElementById("opciones").innerHTML=""
document.getElementById("resultado").innerText="Tu puntaje: "+puntaje+" / "+preguntas.length
}
}

window.onload = mostrarPregunta
