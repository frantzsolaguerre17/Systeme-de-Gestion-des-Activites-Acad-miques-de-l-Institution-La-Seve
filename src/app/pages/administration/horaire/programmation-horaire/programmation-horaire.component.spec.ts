import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgrammationHoraireComponent } from './programmation-horaire.component';

describe('ProgrammationHoraireComponent', () => {
  let component: ProgrammationHoraireComponent;
  let fixture: ComponentFixture<ProgrammationHoraireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ProgrammationHoraireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgrammationHoraireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
