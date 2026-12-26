import { Component, OnInit } from '@angular/core';
import { Circulo } from '../figuras-geometricas';
import { FormsModule } from '@angular/forms';
import { IonInput, IonButton, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [CommonModule, FormsModule, IonInput, IonButton, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg],
})
export class CirculoComponent implements OnInit {

  // Variables para almacenar el radio y el perímetro
  radio: number = 0;
  perimetro: number = 0;

  // Controla la visualización del resultado
  mostrarResultado: boolean = false;

  constructor() { }

  ngOnInit() { }

  // Método encargado de calcular el perímetro del círculo
  calcularPerimetro() {

    // Crea un objeto de la clase Circulo con el radio ingresado
    let circulo = new Circulo(this.radio);

    // Obtiene el perímetro del círculo
    this.perimetro = circulo.calcularPerimetro();

    // Muestra el resultado después de realizar el cálculo
    this.mostrarResultado = true;
  }
}
