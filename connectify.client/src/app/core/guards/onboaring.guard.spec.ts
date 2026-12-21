import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { onboaringGuard } from './onboaring.guard';

describe('onboaringGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => onboaringGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
