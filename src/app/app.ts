import { Component, OnDestroy, OnInit } from '@angular/core';
import { WebSocketService } from './ws/web-socket';
import { CommonModule } from '@angular/common';
import { CrossroadsMap } from "./simulation/crossroads-map/crossroads-map";
import { ControlPanel } from "./simulation/control-panel/control-panel";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [CommonModule, CrossroadsMap, ControlPanel],
})
export class App implements OnInit, OnDestroy {
  constructor(private ws: WebSocketService) {}

  ngOnInit(): void {
    this.ws.connect();
  }

  ngOnDestroy(): void {
    this.ws.disconnect();
  }
}
