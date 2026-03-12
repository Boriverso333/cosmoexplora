
const datosUniverso = [
"🌌 La Vía Láctea tiene entre 100 y 400 mil millones de estrellas.",
"☀️ La luz del Sol tarda aproximadamente 8 minutos en llegar a la Tierra.",
"🪐 Saturno podría flotar en agua porque es menos denso.",
"🌠 Hay más estrellas en el universo que granos de arena en la Tierra."
]

let indiceDato = 0

function cambiarDato(){
const el = document.getElementById("dato-universo")
if(!el) return
el.innerText = datosUniverso[indiceDato]
indiceDato++
if(indiceDato >= datosUniverso.length){ indiceDato = 0 }
}

setInterval(cambiarDato,4000)
window.onload = cambiarDato
