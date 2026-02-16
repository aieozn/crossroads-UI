import { Component, OnDestroy, OnInit } from '@angular/core';
import { StreetLight } from "../street-light/street-light";
import { Light } from '../../types/update-simulation';
import { Car } from "../car/car";
import { CarDetails, outPositions, queuePositions } from '../../config/queue';
import { CarManager } from '../../status/car-manager';
import { Subscription } from 'rxjs';
import { PedestrialManager } from '../../status/pedestrial-manager';
import { Pedestrial } from "../pedestrial/pedestrial";

@Component({
  selector: 'app-crossroads-map',
  imports: [StreetLight, Car, Pedestrial],
  templateUrl: './crossroads-map.html',
  styleUrl: './crossroads-map.scss',
})
export class CrossroadsMap implements OnInit, OnDestroy {
  readonly Light = Light;

  private sub?: Subscription;
  public carIds: string[] = [];
  public pedestrialIds: string[] = [];

  constructor(
    private carManager: CarManager,
    private pedestialManager: PedestrialManager
  ) {}

  ngOnInit(): void {
    this.sub = this.carManager.getActiveCars().subscribe((cars) => {
      this.carIds = cars;
    });

    this.pedestialManager.getActivePedestrials().subscribe((pedestials) => {
      this.pedestrialIds = pedestials;
    })
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

}
