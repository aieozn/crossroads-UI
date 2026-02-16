import { Injectable } from '@angular/core';
import { WebSocketService } from '../ws/web-socket';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { PedestrialStatus, UpdateSimulationMessage } from '../types/update-simulation';

@Injectable({
  providedIn: 'root',
})
export class PedestrialManager {
  private allPedestrialsIds: string[] = [];
  private updates$ = new BehaviorSubject<string[]>([]);

  constructor(ws: WebSocketService) {
      ws
        .messages()
        .pipe(tap(e => this.onUpdate(e)))
        .subscribe();
  }

  // TODO we can better
  private updatePedestrials(pedestrials: PedestrialStatus[]) {
    for (const pedestrial of pedestrials) {
      if (!this.allPedestrialsIds.includes(pedestrial.id)) {
        this.allPedestrialsIds.push(pedestrial.id);
      }
    }

    this.updates$.next(this.allPedestrialsIds);
  }

  public destroyPedestrialById(id: string) {
    this.allPedestrialsIds = this.allPedestrialsIds.filter(e => e !== id);
  }

  public getActivePedestrials(): Observable<string[]> {
    return this.updates$.asObservable();
  }

  public onUpdate(updateMessage: UpdateSimulationMessage | undefined) {
      if (updateMessage === undefined) {
        this.allPedestrialsIds = []
      } else {
        this.updatePedestrials(updateMessage.pedestrials)
      }
  }
}
