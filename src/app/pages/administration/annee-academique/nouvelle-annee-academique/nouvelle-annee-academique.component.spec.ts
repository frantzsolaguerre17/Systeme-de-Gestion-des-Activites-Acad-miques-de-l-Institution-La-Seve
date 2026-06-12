import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvelleAnneeAcademiqueComponent } from './nouvelle-annee-academique.component';

describe('NouvelleAnneeAcademiqueComponent', () => {
  let component: NouvelleAnneeAcademiqueComponent;
  let fixture: ComponentFixture<NouvelleAnneeAcademiqueComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouvelleAnneeAcademiqueComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouvelleAnneeAcademiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
