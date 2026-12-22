import { Injectable } from '@angular/core';
import { Competicion } from '../models/competicion.model';

@Injectable({ providedIn: 'root' })
export class CompeticionesService {
  private competiciones: Competicion[] = [];
  getCompeticiones(): Competicion[] { return this.competiciones; }
}