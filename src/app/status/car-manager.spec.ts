import { TestBed } from '@angular/core/testing';

import { CarManager } from './car-manager';

describe('CarManager', () => {
  let service: CarManager;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarManager);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
