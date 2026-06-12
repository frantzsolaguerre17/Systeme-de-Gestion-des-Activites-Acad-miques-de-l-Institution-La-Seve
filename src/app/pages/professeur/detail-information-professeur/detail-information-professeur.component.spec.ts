import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailInformationProfesseurComponent } from './detail-information-professeur.component';

describe('DetailInformationProfesseurComponent', () => {
  let component: DetailInformationProfesseurComponent;
  let fixture: ComponentFixture<DetailInformationProfesseurComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DetailInformationProfesseurComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailInformationProfesseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
