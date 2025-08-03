
import { Routes } from '@angular/router';
import { PersonListComponent } from './components/person-list/person-list';
import { HomeComponent } from './components/home-component/home-component';

export const routes: Routes = [


  { path: '', component: HomeComponent },
  { path: 'person-list', component: PersonListComponent },

];
