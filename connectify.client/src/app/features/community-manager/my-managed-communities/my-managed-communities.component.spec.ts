import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyManagedCommunitiesComponent } from './my-managed-communities.component';

describe('MyManagedCommunitiesComponent', () => {
  let component: MyManagedCommunitiesComponent;
  let fixture: ComponentFixture<MyManagedCommunitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyManagedCommunitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyManagedCommunitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
