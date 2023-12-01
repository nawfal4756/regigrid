// boolean-state.service.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BooleanStateService {
  private booleanStateSubject = new Subject<boolean>();
  booleanState$ = this.booleanStateSubject.asObservable();

  updateBooleanState(newState: boolean) {
    this.booleanStateSubject.next(newState);
  }
}
