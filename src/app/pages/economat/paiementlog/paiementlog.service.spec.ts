import { TestBed } from '@angular/core/testing';

import { PaiementlogService } from './paiementlog.service';

describe('PaiementlogService', () => {
  let service: PaiementlogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaiementlogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
