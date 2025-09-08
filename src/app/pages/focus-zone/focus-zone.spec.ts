import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FocusZone } from './focus-zone';

describe('FocusZone', () => {
  let component: FocusZone;
  let fixture: ComponentFixture<FocusZone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FocusZone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FocusZone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
