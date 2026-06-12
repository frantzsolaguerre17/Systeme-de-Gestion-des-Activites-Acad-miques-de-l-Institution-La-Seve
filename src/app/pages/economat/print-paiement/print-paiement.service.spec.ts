import { TestBed } from '@angular/core/testing';

import { PrintPaiementService } from './print-paiement.service';

describe('PrintPaiementService', () => {
  let service: PrintPaiementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrintPaiementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
