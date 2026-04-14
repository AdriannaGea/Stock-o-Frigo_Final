import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CartListPageComponent } from './cart-list-page.component';
import { CartListService } from '../../core/services/cart-list.service';
import { of } from 'rxjs';

describe('CartListPageComponent', () => {
  let component: CartListPageComponent;
  let fixture: ComponentFixture<CartListPageComponent>;
  let mockCartListService: jasmine.SpyObj<CartListService>;

  beforeEach(async () => {
    mockCartListService = jasmine.createSpyObj('CartListService', [
      'getCartList',
      'createShoppingList',
    ]);
    mockCartListService.getCartList.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [CartListPageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: CartListService, useValue: mockCartListService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CartListPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
