import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StreetLight } from './street-light';

describe('StreetLight', () => {
  let component: StreetLight;
  let fixture: ComponentFixture<StreetLight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StreetLight]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StreetLight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
