import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicCommunitiesComponent } from './public-communities.component';

describe('PublicCommunitiesComponent', () => {
  let component: PublicCommunitiesComponent;
  let fixture: ComponentFixture<PublicCommunitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicCommunitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicCommunitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
