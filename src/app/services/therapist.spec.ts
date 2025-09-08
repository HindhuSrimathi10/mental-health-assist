import { TestBed } from '@angular/core/testing';

import { Therapist } from './therapist';

describe('Therapist', () => {
  let service: Therapist;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Therapist);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
