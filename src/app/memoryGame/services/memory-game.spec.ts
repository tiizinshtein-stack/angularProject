import { TestBed } from '@angular/core/testing';
import { MemoryGame } from './memory-game';

describe('MemoryGame', () => {
  let service: MemoryGame;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MemoryGame);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
