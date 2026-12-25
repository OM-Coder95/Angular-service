import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { TwoComponent } from './shared/components/different-Instance/two/two.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { HomeComponent } from './shared/components/different-Instance/home/home.component';
import { PostFormComponent } from './shared/components/different-Instance/post-form/post-form.component';
import { ThreeComponent } from './shared/components/different-Instance/three/three.component';
import { ServiceRoutingModule } from './shared/router/service-routing/service-routing.module';
import { MaterialModule } from './shared/components/material/material.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassCardComponent } from './shared/components/passenger-details/components/pass-card/pass-card.component';
import { PassCountComponent } from './shared/components/passenger-details/components/pass-count/pass-count.component';
import { PassDashboardComponent } from './shared/components/passenger-details/components/pass-dashboard/pass-dashboard.component';
import { TodoDashboardComponent } from './shared/components/todoCRUD/todoCRUD1/todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from './shared/components/todoCRUD/todoCRUD1/todo-list/todo-list.component';
import { TodoFormComponent } from './shared/components/todoCRUD/todoCRUD1/todo-form/todo-form.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';


@NgModule({
  declarations: [
    AppComponent,
    PostFormComponent,
    TwoComponent,
    ThreeComponent,
    NavbarComponent,
    HomeComponent,
    PassDashboardComponent,
    PassCountComponent,
    PassCardComponent,
    TodoDashboardComponent,
    TodoListComponent,
    TodoFormComponent,
    GetConfirmComponent

  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    ServiceRoutingModule,
    MaterialModule,
    BrowserAnimationsModule,
    

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
