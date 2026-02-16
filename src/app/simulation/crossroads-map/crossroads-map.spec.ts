import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossroadsMap } from './crossroads-map';

describe('CrossroadsMap', () => {
  let component: CrossroadsMap;
  let fixture: ComponentFixture<CrossroadsMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrossroadsMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrossroadsMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
