import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaiementlogComponent } from './paiementlog.component';

describe('PaiementlogComponent', () => {
  let component: PaiementlogComponent;
  let fixture: ComponentFixture<PaiementlogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaiementlogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaiementlogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
