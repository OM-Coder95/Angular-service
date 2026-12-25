import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';

const matArr = [
  MatButtonModule,
  MatIconModule,
  MatDividerModule,
  MatCardModule,
  MatSnackBarModule,
  ReactiveFormsModule,
  MatDialogModule
]

@NgModule({
  imports: [
    ...matArr
  ],
  exports: [
    ...matArr
  ]
})
export class MaterialModule { }
