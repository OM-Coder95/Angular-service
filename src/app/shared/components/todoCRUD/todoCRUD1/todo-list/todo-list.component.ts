import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/shared/models/todo';
import { TodoService } from 'src/app/shared/service/todo.service';
import { GetConfirmComponent } from '../../../get-confirm/get-confirm.component';
import { ShowMessageService } from 'src/app/shared/service/show-message.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todoArr: Array<Itodo> = []
  constructor(private TodoService: TodoService, private matDialog: MatDialog, private ShowMessageService: ShowMessageService) { }

  ngOnInit(): void {
  }

  onTodoEdit(todo: Itodo) {
    this.TodoService.editTodoSub$.next(todo);
  }

  onTodoDelete(deleteId: string) {
    let matConfig = new MatDialogConfig();
    matConfig.data = `Are you sure, you want to delete the todo with id ${deleteId}?`;
    matConfig.disableClose = true;
    matConfig.width = '400px';

    let matDialogRef = this.matDialog.open(GetConfirmComponent, matConfig);
    matDialogRef.afterClosed()
      .subscribe(res => {
        if (res) {
          this.TodoService.getDeleteId(deleteId);
          this.ShowMessageService.showSuccessMessage(`Todo with id ${deleteId} is deleted successfully.`)
        }
      })

  }

  onIsCompletedStateChange(id: string, eve: Event) {
    let checkbox = eve.target as HTMLInputElement;
    this.TodoService.getCheckBoxState(id, checkbox.checked)
    this.ShowMessageService.showSuccessMessage(`Completion status of Todo ID ${id} has been updated successfully.`);
  }






}
