import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierPromotionComponent } from './modifier-promotion.component';

describe('ModifierPromotionComponent', () => {
  let component: ModifierPromotionComponent;
  let fixture: ComponentFixture<ModifierPromotionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifierPromotionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifierPromotionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
