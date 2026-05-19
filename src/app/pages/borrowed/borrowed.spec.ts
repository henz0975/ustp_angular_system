import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Borrowed } from './borrowed';

describe('Borrowed', () => {
  let component: Borrowed;
  let fixture: ComponentFixture<Borrowed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Borrowed],
    }).compileComponents();

    fixture = TestBed.createComponent(Borrowed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
