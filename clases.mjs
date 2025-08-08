export class Adivinanza{
    constructor(){

        this.intentos = 16
        this.calificacion = 0
    }

    puntuacion(){

            this.calificacion = this.intentos * 6,7

        
    }
    vidas(){

            this.intentos = this.intentos - 1
            
    }

}