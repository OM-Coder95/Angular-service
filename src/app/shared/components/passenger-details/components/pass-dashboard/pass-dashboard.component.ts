import { Component, OnInit } from '@angular/core';
import { passengerArr } from 'src/app/shared/const/passenger';
import { Ipassenger } from 'src/app/shared/models/passenger';
import { PassengerService } from 'src/app/shared/service/passenger.service';

@Component({
  selector: 'app-pass-dashboard',
  templateUrl: './pass-dashboard.component.html',
  styleUrls: ['./pass-dashboard.component.scss']
})
export class PassDashboardComponent implements OnInit {

  passengerArr: Array<Ipassenger> = []
  checkInArr: Array<Ipassenger> = []

  constructor(private PassengerService: PassengerService) { }

  ngOnInit(): void {
    this.getPassengerArr();
    this.getCheckInPassenger();
  }

  getPassengerArr() {
    this.passengerArr = this.PassengerService.fetchPassengers()
  }

  getCheckInPassenger() {
    this.checkInArr = this.passengerArr.filter(p => p.checkedIn);
  }

  getEmitCheckFlag(flag: boolean) {
    this.getCheckInPassenger();
  }



}
