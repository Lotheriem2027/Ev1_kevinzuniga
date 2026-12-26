import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';

// Importación de los componentes de las figuras geométricas
import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

// Importación de los módulos para formularios y directivas
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Importación de los elementos para seleccionar la figura
import { IonSelect, IonSelectOption } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, CirculoComponent, TrianguloComponent, FormsModule, CommonModule, IonSelect, IonSelectOption],
})
export class HomePage {

  // Variable que almacena la figura geométrica seleccionada
  figura: string = '';

  constructor() {}
}
