import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo';
import { TodoService } from 'src/app/shared/service/todo.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoArr: Array<Itodo> = [];
  constructor(private TodoService: TodoService) { }

  ngOnInit(): void {
    this.todoArr = this.TodoService.fetchData();
  }






}
