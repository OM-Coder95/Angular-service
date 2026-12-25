import { Injectable } from '@angular/core';
import { Itodo } from '../models/todo';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  todoArr: Array<Itodo> = [
    {
      todoId: "1",
      todoItem: "Learn Angular",
      isCompleted: false
    },
    {
      todoId: "2",
      todoItem: "Practice TypeScript",
      isCompleted: true
    },
    {
      todoId: "3",
      todoItem: "Learn RxJS Subject",
      isCompleted: false
    },
    {
      todoId: "4",
      todoItem: "Build Todo App",
      isCompleted: false
    },
    {
      todoId: "5",
      todoItem: "Understand Angular Services",
      isCompleted: true
    },
    {
      todoId: "6",
      todoItem: "Practice CRUD Operations",
      isCompleted: false
    },
    {
      todoId: "7",
      todoItem: "Learn Angular Routing",
      isCompleted: true
    },
    {
      todoId: "8",
      todoItem: "Revise JavaScript Concepts",
      isCompleted: false
    }
  ];


  editTodoSub$ = new Subject<Itodo>();
  constructor() { }


  fetchData() {
    return this.todoArr;
  }

  addTodo(newTodo: Itodo) {
    this.todoArr.unshift(newTodo)
  }

  getUpdatedTodo(updatedTodo: Itodo) {
    let getIndex = this.todoArr.findIndex(t => t.todoId === updatedTodo.todoId);
    if (getIndex !== -1) {
      this.todoArr[getIndex] = updatedTodo;
    }
  }

  getDeleteId(deleteId: string) {
    let getIndex = this.todoArr.findIndex(t => t.todoId === deleteId);
    if (getIndex !== -1) {
      this.todoArr.splice(getIndex, 1);
    }
  }


}
