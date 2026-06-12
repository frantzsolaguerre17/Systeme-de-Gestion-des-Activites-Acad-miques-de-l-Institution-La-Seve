import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierAnneeAcademiqueComponent } from './modifier-annee-academique.component';

describe('ModifierAnneeAcademiqueComponent', () => {
  let component: ModifierAnneeAcademiqueComponent;
  let fixture: ComponentFixture<ModifierAnneeAcademiqueComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierAnneeAcademiqueComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierAnneeAcademiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
