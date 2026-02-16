import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { WebSocketService } from '../../ws/web-socket';
import { Direction, PedestrialPosition } from '../../config/queue';
import { Subject, throttleTime } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-control-panel',
  imports: [],
  templateUrl: './control-panel.html',
  styleUrl: './control-panel.scss',
})
export class ControlPanel implements OnInit {
  readonly Direction = Direction;
  private destroyRef = inject(DestroyRef);
  readonly PedestrialPosition = PedestrialPosition;
  private trigger$ = new Subject<void>();

  constructor(private ws: WebSocketService) {}

  ngOnInit(): void {
    this.trigger$
      .pipe(
        throttleTime(2),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.ws.updateState());
  }
  
  updateState(): void {
    this.trigger$.next();
  }

  createCar(from: Direction, to: Direction): void {
    this.ws.createCar(from, to);
  }

  createPedestrial(from: PedestrialPosition, to: PedestrialPosition): void {
    this.ws.createPederstial(from, to);
  }
}
