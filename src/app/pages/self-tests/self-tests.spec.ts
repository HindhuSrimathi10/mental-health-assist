import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelfTests } from './self-tests';

describe('SelfTests', () => {
  let component: SelfTests;
  let fixture: ComponentFixture<SelfTests>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelfTests]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelfTests);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
