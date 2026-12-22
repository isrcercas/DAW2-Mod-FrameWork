import { Injectable } from '@angular/core';
import { Equipo } from '../models/equipo.model';

@Injectable({ providedIn: 'root' })
export class EquiposService {
  private equipos: Equipo[] = [];
  getEquipos(): Equipo[] { return this.equipos; }
}