import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierHoraireComponent } from './modifier-horaire.component';

describe('ModifierHoraireComponent', () => {
  let component: ModifierHoraireComponent;
  let fixture: ComponentFixture<ModifierHoraireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierHoraireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierHoraireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
