import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberRestrictionsComponent } from './member-restrictions.component';

describe('MemberRestrictionsComponent', () => {
  let component: MemberRestrictionsComponent;
  let fixture: ComponentFixture<MemberRestrictionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemberRestrictionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MemberRestrictionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
