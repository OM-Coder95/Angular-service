import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Itodo } from 'src/app/shared/models/todo';
import { ShowMessageService } from 'src/app/shared/service/show-message.service';
import { TodoService } from 'src/app/shared/service/todo.service';
import { UuidService } from 'src/app/shared/service/uuid.service';


@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  todoForm !: FormGroup;

  isInEditMode: boolean = false;
  editTodo: Itodo | null = null;

  constructor(private UuidService: UuidService,
    private TodoService: TodoService,
    private ShowMessageService: ShowMessageService
  ) { }

  ngOnInit(): void {
    this.createTodoForm();
    this.editTodofun();
  }

  createTodoForm() {
    this.todoForm = new FormGroup({
      todoItem: new FormControl(null, [Validators.required]),
      isCompleted: new FormControl(false, { nonNullable: true })
    })
  }

  onTodoAdd() {
    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched();
      return;
    } else {
      let newTodo = {
        ...this.todoForm.value,
        todoId: this.UuidService.getUniqueId()
      }
      this.TodoService.addTodo(newTodo);
      this.todoForm.reset();
      this.ShowMessageService.showSuccessMessage(`todo is added successfully with if ${newTodo.todoId}.`);
    }
  }

  editTodofun() {
    this.TodoService.editTodoSub$
      .subscribe(editObj => {
        this.editTodo = editObj;

        if (this.editTodo) {
          this.isInEditMode = true;
          this.todoForm.patchValue(this.editTodo);
        }
      })
  }

  onTodoUpdate() {
    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched();
      return;
    }
    else if (!this.editTodo) {
      return;
    } else {
      let updatedTodo: Itodo = {
        ...this.todoForm.value,
        todoId: this.editTodo.todoId
      }
      this.TodoService.getUpdatedTodo(updatedTodo);
      this.todoForm.reset();
      this.isInEditMode = false;
      this.editTodo = null;
      this.ShowMessageService.showSuccessMessage(`Todo with id ${updatedTodo.todoId} is updated Successfully.`)
    }
  }




}
