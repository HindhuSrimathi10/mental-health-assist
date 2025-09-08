import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoodMeter } from './mood-meter';

describe('MoodMeter', () => {
  let component: MoodMeter;
  let fixture: ComponentFixture<MoodMeter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoodMeter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoodMeter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
