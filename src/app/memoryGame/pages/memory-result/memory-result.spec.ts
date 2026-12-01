import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemoryResult } from './memory-result';

describe('MemoryResult', () => {
  let component: MemoryResult;
  let fixture: ComponentFixture<MemoryResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryResult],
    }).compileComponents();

    fixture = TestBed.createComponent(MemoryResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
