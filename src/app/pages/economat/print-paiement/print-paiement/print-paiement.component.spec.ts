import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintPaiementComponent } from './print-paiement.component';

describe('PrintPaiementComponent', () => {
  let component: PrintPaiementComponent;
  let fixture: ComponentFixture<PrintPaiementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrintPaiementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintPaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
