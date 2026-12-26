// Clase abstracta que representa una figura geométrica
export abstract class FiguraGeometrica {
    private nombre: string = ""

    constructor(nombre: string) {
        this.nombre = nombre
    }

    // Método abstracto para calcular el perímetro
    abstract calcularPerimetro(): number
}

// Clase Circulo que hereda de FiguraGeometrica
export class Circulo extends FiguraGeometrica {
    private radio: number

    constructor(radio: number) {
        super("Circulo")
        this.radio = radio
    }

    // Calcula el perímetro utilizando el radio
    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio
    }
}

// Clase TrianguloEscaleno que hereda de FiguraGeometrica
export class TrianguloEscaleno extends FiguraGeometrica {
    private ladoA: number
    private ladoB: number
    private ladoC: number

    constructor(ladoA: number, ladoB: number, ladoC: number) {
        super("TrianguloEscaleno")
        this.ladoA = ladoA
        this.ladoB = ladoB
        this.ladoC = ladoC
    }

    // Calcula el perímetro sumando los tres lados
    calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC
    }
}

// Clase TrianguloEquilatero que hereda de TrianguloEscaleno
export class TrianguloEquilatero extends TrianguloEscaleno {

    // Inicializa los tres lados con la misma medida
    constructor(ladoA: number) {
        super(ladoA, ladoA, ladoA)
    }
}