import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clifecycle } from './clifecycle';

describe('Clifecycle', () => {
  let component: Clifecycle;
  let fixture: ComponentFixture<Clifecycle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clifecycle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clifecycle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
