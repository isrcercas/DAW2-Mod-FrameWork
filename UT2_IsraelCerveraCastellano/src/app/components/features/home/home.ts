import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Contacto } from './sections/contacto/contacto';
import { Competiciones } from './sections/competiciones/competiciones';
import { Clasificaciones } from './sections/clasificaciones/clasificaciones';
import { Jugadores } from './sections/jugadores/jugadores';
import { Calendario } from './sections/calendario/calendario';
import { Equipos } from './sections/equipos/equipos';

@Component({
  imports: [Contacto, Competiciones, Clasificaciones, Jugadores, Calendario, Equipos],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  private route = inject(ActivatedRoute);

  // Controla qué vista se muestra: 'inicio' (por defecto) o 'contacto'
  
  vista = signal<string>('inicio');
  //vista = signal<'inicio' | 'contacto' | 'competiciones'>('inicio');
  
  constructor() {
    // Lee la URL: si tiene ?vista=contacto, muestra el formulario
    this.route.queryParams.subscribe(params => {
      //this.vista.set(params['vista'] === 'contacto' ? 'contacto' : 'inicio');
      this.vista.set(params['vista'] ?? 'inicio')
    });
  }

}
