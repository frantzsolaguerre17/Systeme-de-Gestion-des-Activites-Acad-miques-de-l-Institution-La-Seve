import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauParametrePaiementComponent } from './nouveau-parametre-paiement.component';

describe('NouveauParametrePaiementComponent', () => {
  let component: NouveauParametrePaiementComponent;
  let fixture: ComponentFixture<NouveauParametrePaiementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouveauParametrePaiementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouveauParametrePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
