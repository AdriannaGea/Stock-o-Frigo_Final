import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ListComponent } from './list.component';
import { ProductService } from '../../core/services/product.service';
import { HomeService } from '../../core/services/home.service';
import { MessageService } from 'primeng/api';
import { FilterService } from '../../core/services/filter.service';
import { FavoritService } from '../../core/services/favorit.service';
import { CartService } from '../../core/services/cart.service';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Observable, of } from 'rxjs';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let mockProductService: jasmine.SpyObj<ProductService>;
  let mockHomeService: jasmine.SpyObj<HomeService>;
  let mockMessageService: jasmine.SpyObj<MessageService>;
  let mockFilterService: jasmine.SpyObj<FilterService>;
  let mockFavoritService: jasmine.SpyObj<FavoritService>;
  let mockCartService: jasmine.SpyObj<CartService>;
  let mockActivatedRoute: { paramMap: Observable<ParamMap> };

  beforeEach(async () => {
    mockProductService = jasmine.createSpyObj('ProductService', [
      'updateStockQuantity',
    ]);
    mockHomeService = jasmine.createSpyObj('HomeService', ['getHomeId']);
    mockMessageService = jasmine.createSpyObj('MessageService', ['add']);
    mockFilterService = jasmine.createSpyObj('FilterService', [
      'productCheckList',
      'addOneProductToChecklist',
      'removeOneProductFromChecklist',
    ]);
    mockFavoritService = jasmine.createSpyObj('FavoritService', [
      'addFavorite',
      'removeProductFromFavorite',
    ]);
    mockCartService = jasmine.createSpyObj('CartService', [
      'updateCartQuantity',
    ]);
    mockActivatedRoute = {
      paramMap: of({
        get: () => '1',
        getAll: () => ['1'],
        has: () => true,
        keys: [],
      } as ParamMap),
    };

    await TestBed.configureTestingModule({
      imports: [ListComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ProductService, useValue: mockProductService },
        { provide: HomeService, useValue: mockHomeService },
        { provide: MessageService, useValue: mockMessageService },
        { provide: FilterService, useValue: mockFilterService },
        { provide: FavoritService, useValue: mockFavoritService },
        { provide: CartService, useValue: mockCartService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;

    // Mock the products input as it's required
    // Actually the input is defined as `products = input.required<Product[]>();`
    // I need to set the input, but it's a Signal input.
    // I might need to set it via `fixture.componentRef.setInput`.
    fixture.componentRef.setInput('products', []);
    fixture.componentRef.setInput('activePage', 'stock');

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
