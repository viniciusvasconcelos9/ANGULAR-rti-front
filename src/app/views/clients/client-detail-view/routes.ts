import { ClientDetailViewComponent } from './client-detail-view.component';

import { Routes } from '@angular/router';
export const routes: Routes = [
    {
      path: '',
      component: ClientDetailViewComponent,
      data: {
        title: 'Cliente View'
      }
    }
  ];