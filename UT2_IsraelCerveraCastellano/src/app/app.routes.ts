import { Routes } from '@angular/router';
import { Layouts } from './components/layouts/layouts';
import { Home } from './components/features/home/home';
import { Contacto } from './components/features/home/sections/contacto/contacto';
import { Calendario } from './components/features/home/sections/calendario/calendario';
import { Clasificaciones } from './components/features/home/sections/clasificaciones/clasificaciones';
import { Competiciones } from './components/features/home/sections/competiciones/competiciones';
import { Equipos } from './components/features/home/sections/equipos/equipos';
import { Jugadores } from './components/features/home/sections/jugadores/jugadores';

export const routes: Routes = [
  {
    path: '',
    component: Layouts,
    children: [
      { path: '', component: Home },
      { path: 'contacto', component: Contacto },
      { path: 'calendario', component: Calendario },
      { path: 'clasificaciones', component: Clasificaciones },
      { path: 'competiciones', component: Competiciones },
      { path: 'equipos', component: Equipos },
      { path: 'jugadores', component: Jugadores },
    ]
  }
];

