import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierPosteComponent } from './modifier-poste.component';

describe('ModifierPosteComponent', () => {
  let component: ModifierPosteComponent;
  let fixture: ComponentFixture<ModifierPosteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierPosteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierPosteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
