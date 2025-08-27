import { ClientVewComponent } from './client-vew.component';
import { Routes } from '@angular/router';
export const routes: Routes = [
    {
      path: '',
      component: ClientVewComponent,
      data: {
        title: 'Clientes'
      }
    }
  ];