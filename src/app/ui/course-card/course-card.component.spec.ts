import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseCardComponents } from './course-card.components';

describe('CourseCardComponents', () => {
  let component: CourseCardComponents;
  let fixture: ComponentFixture<CourseCardComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCardComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
