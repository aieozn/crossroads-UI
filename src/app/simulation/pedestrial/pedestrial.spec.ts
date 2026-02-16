import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pedestrial } from './pedestrial';

describe('Pedestrial', () => {
  let component: Pedestrial;
  let fixture: ComponentFixture<Pedestrial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pedestrial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pedestrial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
