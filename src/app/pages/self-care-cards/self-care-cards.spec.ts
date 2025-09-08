import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelfCareCards } from './self-care-cards';

describe('SelfCareCards', () => {
  let component: SelfCareCards;
  let fixture: ComponentFixture<SelfCareCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelfCareCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelfCareCards);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
