import { Injectable } from '@angular/core';
import { WebSocketService } from '../ws/web-socket';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CarDefinition, Road, UpdateSimulationMessage } from '../types/update-simulation';

@Injectable({
  providedIn: 'root',
})
export class CarManager {  
  private allCarIds: string[] = [];
  private updates$ = new BehaviorSubject<string[]>([]);
  
  constructor(ws: WebSocketService) {
    ws.messages()
      .pipe(tap(e => this.onUpdate(e)))
      .subscribe();
  }

  public getActiveCars(): Observable<string[]> {
    return this.updates$.asObservable();
  }

  public destroyCarById(id: string) {
    this.allCarIds = this.allCarIds.filter(e => e !== id);
  }

  private onUpdate(updateMessage: UpdateSimulationMessage | undefined) {
      if (updateMessage === undefined) {
        this.allCarIds = []
      } else {
        this.updateCars(updateMessage.roads)
      }
  }

  // TODO we can better
  private updateCars(update: Record<Road, CarDefinition[]>) {
    for (const cars of Object.values(update)) {
      for (const car of cars) {
        if (!this.allCarIds.includes(car.id)) {
          this.allCarIds.push(car.id)
        }
      }
    }

    this.updates$.next(this.allCarIds);
  }
}
