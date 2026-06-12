import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouveauDevoirComponent } from './nouveau-devoir.component';

describe('NouveauDevoirComponent', () => {
  let component: NouveauDevoirComponent;
  let fixture: ComponentFixture<NouveauDevoirComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouveauDevoirComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouveauDevoirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
