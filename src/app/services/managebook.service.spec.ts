import { TestBed } from '@angular/core/testing';

import { ManagebookService } from './managebook.service';

describe('ManagebookService', () => {
  let service: ManagebookService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManagebookService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
