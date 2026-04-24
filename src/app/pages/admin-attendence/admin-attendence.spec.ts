import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAttendence } from './admin-attendence';

describe('AdminAttendence', () => {
  let component: AdminAttendence;
  let fixture: ComponentFixture<AdminAttendence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAttendence],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminAttendence);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
