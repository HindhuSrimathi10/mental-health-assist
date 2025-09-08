import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SosHelpline } from './sos-helpline';

describe('SosHelpline', () => {
  let component: SosHelpline;
  let fixture: ComponentFixture<SosHelpline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SosHelpline]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SosHelpline);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
