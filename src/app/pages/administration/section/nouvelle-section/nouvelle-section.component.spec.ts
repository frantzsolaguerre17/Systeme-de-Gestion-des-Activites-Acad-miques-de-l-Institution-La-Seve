import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvelleSectionComponent } from './nouvelle-section.component';

describe('NouvelleSectionComponent', () => {
  let component: NouvelleSectionComponent;
  let fixture: ComponentFixture<NouvelleSectionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouvelleSectionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouvelleSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
