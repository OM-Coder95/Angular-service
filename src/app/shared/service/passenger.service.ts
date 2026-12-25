import { Injectable } from '@angular/core';
import { passengerArr } from '../const/passenger';
import { Ipassenger } from '../models/passenger';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

  passengerArr: Array<Ipassenger> = passengerArr
  constructor() { }

  fetchPassengers() {
    return this.passengerArr;
  }

  updatePassenger(updatedObj: Ipassenger) {
    const getIndex = this.passengerArr.findIndex(p => p.id === updatedObj.id);
    this.passengerArr[getIndex] = updatedObj;
  }

  deletePassenger(deleteId: number) {
    const getIndex = this.passengerArr.findIndex(p => p.id === deleteId);
    this.passengerArr.splice(getIndex, 1);
  }
}
