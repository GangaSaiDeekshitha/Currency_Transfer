import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransferOthersComponent } from './transfer-others.component';

describe('TransferOthersComponent', () => {
  let component: TransferOthersComponent;
  let fixture: ComponentFixture<TransferOthersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransferOthersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransferOthersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
