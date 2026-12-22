import { Injectable } from '@angular/core';
import { Jugador } from '../models/jugador.model';

@Injectable({ providedIn: 'root' })
export class JugadoresService {
  private jugadores: Jugador[] = [];
  getJugadores(): Jugador[] { return this.jugadores; }
}