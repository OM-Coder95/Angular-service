import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipassenger } from 'src/app/shared/models/passenger';
import { PassengerService } from 'src/app/shared/service/passenger.service';
import { ShowMessageService } from 'src/app/shared/service/show-message.service';
import { GetConfirmComponent } from '../../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {
  @Input() passObj !: Ipassenger;
  @Input() checkInCount: Array<Ipassenger> = [];

  @ViewChild('fullName') fullName !: ElementRef;
  @Output() emitCheckInFlag: EventEmitter<boolean> = new EventEmitter<boolean>();

  isInEditMode: boolean = false;

  constructor(private PassengerService: PassengerService, private ShowMessageService: ShowMessageService, private matDialog: MatDialog) { }

  ngOnInit(): void {
  }

  onFullNameUpdate() {
    let updatedObj = {
      ...this.passObj,
      fullname: this.fullName.nativeElement.value
    }
    this.PassengerService.updatePassenger(updatedObj)
    this.isInEditMode = false;


    this.ShowMessageService.showSuccessMessage(`Passenger with id ${updatedObj.id} is updated Successfully.`)
  }

  onPassengerRemove(deleteId: number) {
    let matConfig = new MatDialogConfig();
    matConfig.data = `Are you sure, You want to delete this passenger whose id ${deleteId}?`;
    matConfig.disableClose = true;
    matConfig.width = '400px';

    let matDialog = this.matDialog.open(GetConfirmComponent, matConfig);
    matDialog.afterClosed()
      .subscribe(res => {
        if (res) {
          this.PassengerService.deletePassenger(deleteId);
          this.emitCheckInFlag.emit(true);
          this.ShowMessageService.showSuccessMessage(`Passenger with id ${deleteId} is deleted successfully.`)
        }
      })
  }
}
