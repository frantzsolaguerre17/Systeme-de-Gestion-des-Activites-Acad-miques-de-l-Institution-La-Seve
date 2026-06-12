import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListParametrePaiementComponent } from './list-parametre-paiement.component';

describe('ListParametrePaiementComponent', () => {
  let component: ListParametrePaiementComponent;
  let fixture: ComponentFixture<ListParametrePaiementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListParametrePaiementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListParametrePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
