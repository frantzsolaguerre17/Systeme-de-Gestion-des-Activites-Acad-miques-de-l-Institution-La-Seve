import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentEleveComponent } from './document-eleve.component';

describe('DocumentEleveComponent', () => {
  let component: DocumentEleveComponent;
  let fixture: ComponentFixture<DocumentEleveComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DocumentEleveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentEleveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
