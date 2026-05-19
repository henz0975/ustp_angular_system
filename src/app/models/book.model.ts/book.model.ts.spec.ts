import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookModelTs } from './book.model.ts';

describe('BookModelTs', () => {
  let component: BookModelTs;
  let fixture: ComponentFixture<BookModelTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookModelTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookModelTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});