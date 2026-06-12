import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauProfesseurComponent } from './nouveau-professeur.component';

describe('NouveauProfesseurComponent', () => {
  let component: NouveauProfesseurComponent;
  let fixture: ComponentFixture<NouveauProfesseurComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouveauProfesseurComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouveauProfesseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
