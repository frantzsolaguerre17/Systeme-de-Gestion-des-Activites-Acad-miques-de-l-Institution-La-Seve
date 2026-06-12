import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeDevoirComponent } from './liste-devoir.component';

describe('ListeDevoirComponent', () => {
  let component: ListeDevoirComponent;
  let fixture: ComponentFixture<ListeDevoirComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListeDevoirComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListeDevoirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
