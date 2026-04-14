import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { CartPageComponent } from './cart-page.component';
import { HomeService } from '../../core/services/home.service';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { FilterService, MessageService } from 'primeng/api';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('CartPageComponent', () => {
  let component: CartPageComponent;
  let fixture: ComponentFixture<CartPageComponent>;

  beforeEach(async () => {
    const homeServiceSpy = jasmine.createSpyObj('HomeService', ['getHomeId']);
    const productServiceSpy = jasmine.createSpyObj('ProductService', [
      'getProducts',
    ]);
    const cartServiceSpy = jasmine.createSpyObj('CartService', [
      'addProductToShoppingList',
      'getCartProduct',
    ]);
    cartServiceSpy.getCartProduct.and.returnValue(of({ products: [] }));
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);
    const filterServiceSpy = jasmine.createSpyObj('FilterService', ['filter']);
    const activatedRouteSpy = { paramMap: of({ get: () => '1' }) };

    await TestBed.configureTestingModule({
      imports: [CartPageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: HomeService, useValue: homeServiceSpy },
        { provide: ProductService, useValue: productServiceSpy },
        { provide: CartService, useValue: cartServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
        { provide: FilterService, useValue: filterServiceSpy },
        { provide: ActivatedRoute, useValue: activatedRouteSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CartPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
