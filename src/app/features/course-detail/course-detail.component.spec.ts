import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseDetailComponents } from './course-detail.components';

describe('CourseDetailComponents', () => {
  let component: CourseDetailComponents;
  let fixture: ComponentFixture<CourseDetailComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseDetailComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseDetailComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
