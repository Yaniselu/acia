import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Abonament } from './abonament';

describe('Abonament', () => {
  let component: Abonament;
  let fixture: ComponentFixture<Abonament>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Abonament]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Abonament);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
