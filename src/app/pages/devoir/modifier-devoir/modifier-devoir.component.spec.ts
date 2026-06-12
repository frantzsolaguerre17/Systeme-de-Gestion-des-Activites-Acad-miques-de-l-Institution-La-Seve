import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierDevoirComponent } from './modifier-devoir.component';

describe('ModifierDevoirComponent', () => {
  let component: ModifierDevoirComponent;
  let fixture: ComponentFixture<ModifierDevoirComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierDevoirComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierDevoirComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
