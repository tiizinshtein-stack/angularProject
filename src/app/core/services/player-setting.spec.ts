import { TestBed } from '@angular/core/testing';
import { PlayerSetting } from './player-setting';

describe('PlayerSetting', () => {
  let service: PlayerSetting;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayerSetting);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
