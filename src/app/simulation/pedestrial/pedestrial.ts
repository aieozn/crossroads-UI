import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { WebSocketService } from '../../ws/web-socket';
import { PedestrialManager } from '../../status/pedestrial-manager';
import { Subscription, tap } from 'rxjs';
import { PedestrialStatus, UpdateSimulationMessage } from '../../types/update-simulation';
import { pedestrialPositions } from '../../config/queue';

@Component({
  selector: 'app-pedestrial',
  imports: [],
  templateUrl: './pedestrial.html',
  styleUrl: './pedestrial.scss',
})
export class Pedestrial implements OnInit, OnDestroy {
  public x: number = 0;
  public y: number = 0;
  public rotation: number = 0;

  private sub?: Subscription;

  @Input({ required: true }) id!: string;
  
  constructor (
    private ws: WebSocketService,
    private pedestrialManager: PedestrialManager
  ) {
    
  }

  // TODO count pedestrials and add number
  ngOnInit(): void {
    this.sub = this.ws.messages()
      .pipe(tap(update => this.updateState(update)))
      .subscribe();
  }

  private updateState(update: UpdateSimulationMessage | undefined) {
    if (update === undefined) return;

    for (const pedestrial of update.pedestrials) {
      if (pedestrial.id === this.id) {
        const positionMapping = pedestrialPositions[pedestrial.active];

        this.x = positionMapping.x;
        this.y = positionMapping.y;
        this.rotation = positionMapping.rotation;

        return;
      }
    }

    this.pedestrialManager.destroyPedestrialById(this.id);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
