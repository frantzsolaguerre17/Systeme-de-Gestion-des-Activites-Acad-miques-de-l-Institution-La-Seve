import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauCoursComponent } from './nouveau-cours.component';

describe('NouveauCoursComponent', () => {
  let component: NouveauCoursComponent;
  let fixture: ComponentFixture<NouveauCoursComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouveauCoursComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouveauCoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
