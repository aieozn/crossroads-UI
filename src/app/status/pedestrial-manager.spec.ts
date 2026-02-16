import { TestBed } from '@angular/core/testing';

import { PedestrialManager } from './pedestrial-manager';

describe('PedestrialManager', () => {
  let service: PedestrialManager;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PedestrialManager);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
