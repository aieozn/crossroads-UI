import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Direction, outPositions, QueuePosition, queuePositions } from '../../config/queue';
import { WebSocketService } from '../../ws/web-socket';
import { Subscription, tap } from 'rxjs';
import { Road, CarDefinition, UpdateSimulationMessage } from '../../types/update-simulation';
import { CarManager } from '../../status/car-manager';

@Component({
  selector: 'app-car',
  imports: [],
  templateUrl: './car.html',
  styleUrl: './car.scss',
})
export class Car implements OnInit, OnDestroy{
  @Input({ required: true }) id!: string;

  public x: number = 0;
  public y: number = 0;
  public rotation: number = 0;

  private sub?: Subscription;
  private from: Direction | undefined;
  private to: Direction | undefined;

  private outPositionIndex = -1;

  constructor (
    private ws: WebSocketService,
    private carManager: CarManager
  ) {

  }

  ngOnInit(): void {
    this.sub = this.ws
      .messages()
      .pipe(tap((update) => this.updateState(update)))
      .subscribe();
  }

  private updateState(update: UpdateSimulationMessage | undefined) {
    if (update === undefined) return;
    const roads = update.roads;

    for (const roadKey of Object.keys(roads)) {
      const roadName = roadKey as Road;
      const roadCars = roads[roadName];
      for (var i = 0; i < roadCars.length; i++) {
        const car = roadCars[i];

        if (car.id === this.id) {
          const positionMapping = queuePositions[roadName][i];
          if (positionMapping) {
            this.x = positionMapping.x;
            this.y = positionMapping.y;
            this.rotation = positionMapping.rotation;
            this.from = car.from;
            this.to = car.to;
          }

          return;
        }
      }
    }

    // Car not found
    this.outPositionIndex += 1;

    const out = outPositions[this.from!][this.to!];
    if (this.outPositionIndex < out.length) {
      this.x = out[this.outPositionIndex].x
      this.y = out[this.outPositionIndex].y
      this.rotation = out[this.outPositionIndex].rotation
    } else {
      this.carManager.destroyCarById(this.id);
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
