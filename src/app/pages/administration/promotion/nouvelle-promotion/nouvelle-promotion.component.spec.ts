import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvellePromotionComponent } from './nouvelle-promotion.component';

describe('NouvellePromotionComponent', () => {
  let component: NouvellePromotionComponent;
  let fixture: ComponentFixture<NouvellePromotionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NouvellePromotionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NouvellePromotionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
