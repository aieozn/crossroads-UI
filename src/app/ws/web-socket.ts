import { Injectable } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import { BehaviorSubject, Observable } from 'rxjs';
import SockJS from 'sockjs-client';
import { CarDefinition, Road, UpdateSimulationMessage } from '../types/update-simulation';
import { Direction, PedestrialPosition } from '../config/queue';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {

  private client: Client | null = null;
  private updates$ = new BehaviorSubject<UpdateSimulationMessage | undefined>(undefined);

  connect(): void {
    if (this.client?.active) return;

    this.client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      reconnectDelay: 3000,
      debug: (str) => console.log('[STOMP]', str),
      onConnect: () => {
        // subskrypcja wiadomości od backendu
        this.client?.subscribe('/user/simulation/updates', (message: IMessage) => {
          console.log(JSON.parse(message.body))
          this.updates$.next(JSON.parse(message.body));
        });

        this.updates$.next(undefined);
        this.updateState();
      },
      onStompError: (frame) => {
        console.error('Broker error:', frame.headers['message']);
        console.error('Details:', frame.body);
      },
    });

    this.client.activate();
  }

  disconnect(): void {
    this.client?.deactivate();
    this.client = null;
  }

  messages(): Observable<UpdateSimulationMessage | undefined> {
    return this.updates$.asObservable();
  }

  updateState(): void {
    if (!this.client?.active) return;

    this.client.publish({
      destination: '/app/next-state'
    });
  }

  createCar(from: Direction, to: Direction): void {
    if (!this.client?.active) return;

    this.client.publish({
      destination: '/app/create-car',
      body: JSON.stringify({
        from, to
      })
    });
  }

  createPederstial(from: PedestrialPosition, to: PedestrialPosition): void {
    if (!this.client?.active) return;

    this.client.publish({
      destination: '/app/create-pedestrial',
      body: JSON.stringify({
        from, to
      })
    });
  }
}
