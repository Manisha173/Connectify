import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityManagerLayoutComponent } from './community-manager-layout.component';

describe('CommunityManagerLayoutComponent', () => {
  let component: CommunityManagerLayoutComponent;
  let fixture: ComponentFixture<CommunityManagerLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunityManagerLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommunityManagerLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
