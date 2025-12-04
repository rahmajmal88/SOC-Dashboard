import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertCards } from './alert-cards';

describe('AlertCards', () => {
  let component: AlertCards;
  let fixture: ComponentFixture<AlertCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlertCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlertCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
