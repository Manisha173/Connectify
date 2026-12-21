import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicPostDetailsComponent } from './public-post-details.component';

describe('PublicPostDetailsComponent', () => {
  let component: PublicPostDetailsComponent;
  let fixture: ComponentFixture<PublicPostDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicPostDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicPostDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
