import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierSectionComponent } from './modifier-section.component';

describe('ModifierSectionComponent', () => {
  let component: ModifierSectionComponent;
  let fixture: ComponentFixture<ModifierSectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
