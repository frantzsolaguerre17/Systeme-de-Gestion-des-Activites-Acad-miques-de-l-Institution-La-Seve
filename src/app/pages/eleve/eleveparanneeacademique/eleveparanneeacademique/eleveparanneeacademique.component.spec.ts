import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EleveparanneeacademiqueComponent } from './eleveparanneeacademique.component';

describe('EleveparanneeacademiqueComponent', () => {
  let component: EleveparanneeacademiqueComponent;
  let fixture: ComponentFixture<EleveparanneeacademiqueComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EleveparanneeacademiqueComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EleveparanneeacademiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
