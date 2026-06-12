import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvelleClasseComponent } from './nouvelle-classe.component';

describe('NouvelleClasseComponent', () => {
  let component: NouvelleClasseComponent;
  let fixture: ComponentFixture<NouvelleClasseComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouvelleClasseComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouvelleClasseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
