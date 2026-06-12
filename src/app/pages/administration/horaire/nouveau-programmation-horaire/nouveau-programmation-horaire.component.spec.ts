import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauProgrammationHoraireComponent } from './nouveau-programmation-horaire.component';

describe('NouveauProgrammationHoraireComponent', () => {
  let component: NouveauProgrammationHoraireComponent;
  let fixture: ComponentFixture<NouveauProgrammationHoraireComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouveauProgrammationHoraireComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouveauProgrammationHoraireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
