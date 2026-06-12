import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MoyennesComponent } from './moyennes.component';

describe('MoyennesComponent', () => {
  let component: MoyennesComponent;
  let fixture: ComponentFixture<MoyennesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MoyennesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MoyennesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
