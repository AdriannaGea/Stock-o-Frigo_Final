import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { StockPageComponent } from './stock-page.component';
import { HomeService } from '../../core/services/home.service';
import { ProductService } from '../../core/services/product.service';
import { FilterService } from '../../core/services/filter.service';
import { MessageService } from 'primeng/api';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

describe('StockPageComponent', () => {
  let component: StockPageComponent;
  let fixture: ComponentFixture<StockPageComponent>;

  beforeEach(async () => {
    const homeServiceSpy = jasmine.createSpyObj('HomeService', [
      'getHomeId',
      'productAdded$',
      'notifyProductAdded',
      'getHomeProduct',
      'addHomeProduct',
    ]);
    homeServiceSpy.productAdded$ = of();
    homeServiceSpy.getHomeId.and.returnValue('1');
    homeServiceSpy.getHomeProduct.and.returnValue(of([]));
    const productServiceSpy = jasmine.createSpyObj('ProductService', [
      'removeStockProduct',
    ]);
    const filterServiceSpy = jasmine.createSpyObj('FilterService', [
      'productCheckList',
      'removeAllProductChecklist',
    ]);
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [StockPageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: HomeService, useValue: homeServiceSpy },
        { provide: ProductService, useValue: productServiceSpy },
        { provide: FilterService, useValue: filterServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(StockPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
