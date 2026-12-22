import { Injectable } from '@angular/core';
import { Clasificacion } from '../models/clasificacion.model';

@Injectable({ providedIn: 'root' })
export class ClasificacionesService {
  private clasificaciones: Clasificacion[] = [];
  getClasificaciones(): Clasificacion[] { return this.clasificaciones; }
}