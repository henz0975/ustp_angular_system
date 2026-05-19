import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BorrowCard } from './borrow-card';

describe('BorrowCard', () => {
  let component: BorrowCard;
  let fixture: ComponentFixture<BorrowCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BorrowCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BorrowCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});