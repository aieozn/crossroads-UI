import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit } from '@angular/core';
import { WebSocketService } from '../../ws/web-socket';
import { Subscription } from 'rxjs';
import { Light, LightColor, UpdateSimulationMessage } from '../../types/update-simulation';

@Component({
  selector: 'app-street-light',
  imports: [],
  templateUrl: './street-light.html',
  styleUrl: './street-light.scss',
})
export class StreetLight implements OnInit, OnDestroy {
  @Input({ required: true }) name!: Light;
  private sub?: Subscription;
  
  public backgroundColor = "unset";
  public backgroundUrl = "none";
  private greenArrowBackgroundUrl = "url('/assets/green-arrow.png')";
  
  constructor(private ws: WebSocketService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.sub = this.ws.messages().subscribe((msg) => this.updateState(msg));
  }

  updateState(body: UpdateSimulationMessage | undefined): void {
    if (body === undefined) return;

    if (body.state[this.name]) {
      const color = body.state[this.name]!;
      this.updateColor(color);
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.ws.disconnect();
  }

  async updateColor(color: LightColor) {
    this.backgroundColor = 'unset';
    this.backgroundUrl = 'none';

    if (color === LightColor.GREEN) {
      this.backgroundColor = 'green';
    } else if (color === LightColor.RED) {
      this.backgroundColor = 'red'
    } else if (color == LightColor.YELLOW) {
      this.backgroundColor = 'yellow';
    } else if (color === LightColor.GREEN_ARROW) {
      this.backgroundUrl = this.greenArrowBackgroundUrl;
    } else {
      throw 'Unknown color';
    }

    this.cdr.markForCheck();
  }
}
