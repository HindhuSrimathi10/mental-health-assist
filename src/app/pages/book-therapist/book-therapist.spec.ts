import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookTherapist } from './book-therapist';

describe('BookTherapist', () => {
  let component: BookTherapist;
  let fixture: ComponentFixture<BookTherapist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookTherapist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookTherapist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
