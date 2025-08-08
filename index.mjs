import { Adivinanza } from "./clases.mjs";
import { input } from "./utils.mjs";

const adv = new Adivinanza()
let resultado = ""
function adivino (){
    const abecedario = "abcdefghijklmnopqrstuvwxyz";
    const letra = Math.floor(Math.random() * abecedario.length) 
    resultado = abecedario.charAt(letra)
    return resultado
}

adivino()

while (adv.intentos > 0) {
    console.clear()

    console.log(`
        Ingrese una letra
        Intentos disponibles ${adv.intentos}`)

    const intento = await input("letra: ")
    adv.puntuacion(intento)


    if (intento == resultado) {
        adv.puntuacion(intento)
        console.log(`Su puntuacion es: ${adv.calificacion}`)
        await input("")
    }
    if (intento !== resultado){
        adv.vidas()
        console.log("La letra es incorrecta")
        await input("")
    }

}


