import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from '../../components/different-Instance/home/home.component';
import { PassDashboardComponent } from '../../components/passenger-details/components/pass-dashboard/pass-dashboard.component';
import { TodoDashboardComponent } from '../../components/todoCRUD/todoCRUD1/todo-dashboard/todo-dashboard.component';


const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'passenger',
    component: PassDashboardComponent
  },
  {
    path: 'todo',
    component: TodoDashboardComponent
  }
]

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class ServiceRoutingModule { }
