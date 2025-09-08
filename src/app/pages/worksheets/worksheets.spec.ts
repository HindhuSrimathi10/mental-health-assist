import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Worksheets } from './worksheets';

describe('Worksheets', () => {
  let component: Worksheets;
  let fixture: ComponentFixture<Worksheets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Worksheets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Worksheets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
