import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierProgrammationHoraireComponent } from './modifier-programmation-horaire.component';

describe('ModifierProgrammationHoraireComponent', () => {
  let component: ModifierProgrammationHoraireComponent;
  let fixture: ComponentFixture<ModifierProgrammationHoraireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierProgrammationHoraireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierProgrammationHoraireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
