import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Owmpipe } from './owmpipe';

describe('Owmpipe', () => {
  let component: Owmpipe;
  let fixture: ComponentFixture<Owmpipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Owmpipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Owmpipe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
