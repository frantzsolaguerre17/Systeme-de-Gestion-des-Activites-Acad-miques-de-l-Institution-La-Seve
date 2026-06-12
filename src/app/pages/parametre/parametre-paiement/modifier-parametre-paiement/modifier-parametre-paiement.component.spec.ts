import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierParametrePaiementComponent } from './modifier-parametre-paiement.component';

describe('ModifierParametrePaiementComponent', () => {
  let component: ModifierParametrePaiementComponent;
  let fixture: ComponentFixture<ModifierParametrePaiementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierParametrePaiementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierParametrePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
