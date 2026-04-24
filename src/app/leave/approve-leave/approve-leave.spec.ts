import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveLeave } from './approve-leave';

describe('ApproveLeave', () => {
  let component: ApproveLeave;
  let fixture: ComponentFixture<ApproveLeave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApproveLeave],
    }).compileComponents();

    fixture = TestBed.createComponent(ApproveLeave);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
