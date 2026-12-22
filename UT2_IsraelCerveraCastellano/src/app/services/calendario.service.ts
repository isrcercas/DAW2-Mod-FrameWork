import { Injectable } from '@angular/core';
import { Partido } from '../models/calendario.model';

@Injectable({ providedIn: 'root' })
export class CalendarioService {
  private partidos: Partido[] = [];
  getPartidos(): Partido[] { return this.partidos; }
}