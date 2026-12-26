import { Component, OnInit } from '@angular/core';
import { TrianguloEscaleno } from '../figuras-geometricas';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [CommonModule, FormsModule, IonInput, IonButton, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg],
})
export class TrianguloComponent implements OnInit {

  // Variables para almacenar las medidas de los tres lados
  ladoA: number = 0;
  ladoB: number = 0;
  ladoC: number = 0;

  // Variable para almacenar el perímetro
  perimetro: number = 0;

  // Controla la visualización del resultado
  mostrarResultado: boolean = false;

  constructor() { }

  ngOnInit() { }

  // Método encargado de calcular el perímetro del triángulo
  calcularPerimetro() {

    // Crea un objeto de la clase TrianguloEscaleno
    let triangulo = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);

    // Obtiene el perímetro del triángulo
    this.perimetro = triangulo.calcularPerimetro();

    // Muestra el resultado después de realizar el cálculo
    this.mostrarResultado = true;
  }
}