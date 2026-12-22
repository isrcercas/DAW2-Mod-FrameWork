import { Routes } from '@angular/router';
import {Layouts} from './components/layouts/layouts';
import {Home} from './components/features/home/home';
import {Contacto} from './components/features/home/sections/contacto/contacto';

export const routes: Routes = [
  {
    path: '',
    component: Layouts, // <-- Usado aquí
    children: [
      { path: '', component: Home },
      { path: 'contacto', component: Contacto },
      // Tus secciones futuras irán aquí
    ]
  }
];

