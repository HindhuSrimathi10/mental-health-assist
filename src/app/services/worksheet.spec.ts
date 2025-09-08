import { TestBed } from '@angular/core/testing';

import { Worksheet } from './worksheet';

describe('Worksheet', () => {
  let service: Worksheet;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Worksheet);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
