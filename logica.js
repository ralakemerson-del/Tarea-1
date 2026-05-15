let nombre=document.getElementById("nombre")
let soltero=document.getElementById("soltero")
let casado=document.getElementById("casado")
let divor=document.getElementById("divor")
let caja=document.getElementById("caja")
let boton=document.getElementById("boton")
boton.addEventListener("click",resultado)

let arreglo =[]
function resultado(){

        let nombre2=nombre.value
    let soltero2=soltero.value
    let casado2=casado.value
    let divor2=divor.value
  
    let Personas = {

        G1: nombre2,
        G2: soltero2,
        G3: casado2,
        G4:divor2
      
    }

    arreglo.push(Personas)

    caja.innerHTML = caja.innerHTML + 
    `<div>
    <p>${Personas.G1}</p>
     <p>${Personas.G2}</p>
      <p>${Personas.G3}</p>
      <p>${Personas.G4}</p>
     
      <hr><hr>

    </div>`
}
