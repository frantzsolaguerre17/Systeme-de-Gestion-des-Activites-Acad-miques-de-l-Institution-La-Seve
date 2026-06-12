import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAnneeAcademiqueComponent } from './list-annee-academique.component';

describe('ListAnneeAcademiqueComponent', () => {
  let component: ListAnneeAcademiqueComponent;
  let fixture: ComponentFixture<ListAnneeAcademiqueComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAnneeAcademiqueComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAnneeAcademiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
