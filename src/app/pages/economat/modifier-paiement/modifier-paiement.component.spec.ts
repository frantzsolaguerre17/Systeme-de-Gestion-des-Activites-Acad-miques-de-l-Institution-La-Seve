import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierPaiementComponent } from './modifier-paiement.component';

describe('ModifierPaiementComponent', () => {
  let component: ModifierPaiementComponent;
  let fixture: ComponentFixture<ModifierPaiementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierPaiementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierPaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
