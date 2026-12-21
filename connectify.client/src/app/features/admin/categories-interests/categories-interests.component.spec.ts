import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriesInterestsComponent } from './categories-interests.component';

describe('CategoriesInterestsComponent', () => {
  let component: CategoriesInterestsComponent;
  let fixture: ComponentFixture<CategoriesInterestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriesInterestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoriesInterestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
