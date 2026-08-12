import { Routes } from '@angular/router';
import { Main } from './feature/main/main'; 
import { Program } from './feature/program/program';
import { Contact } from './feature/contact/contact';
import { Reviews } from './feature/reviews/reviews';
import { Abonament } from './feature/abonament/abonament';

export const appRoutes: Routes = [
  { path: '', component: Main }, 
  { path: 'program', component: Program }, 
  { path: 'contact', component: Contact },   
  { path: 'reviews', component: Reviews },
  { path: 'abonament', component: Abonament  },
  { path: '**', redirectTo: '', pathMatch: 'full' } 
];
