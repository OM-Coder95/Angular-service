import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class ShowMessageService {

  constructor(private _snackBar : MatSnackBar ) { }

  showSuccessMessage(msg : string) {
    this._snackBar.open(msg, 'close', {
      horizontalPosition : 'center',
      verticalPosition : 'bottom',
      duration : 2000
    })
  }
}
