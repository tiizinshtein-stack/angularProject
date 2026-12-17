import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemorySetup } from './memory-setup';

describe('MemorySetup', () => {
  let component: MemorySetup;
  let fixture: ComponentFixture<MemorySetup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemorySetup],
    }).compileComponents();

    fixture = TestBed.createComponent(MemorySetup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
