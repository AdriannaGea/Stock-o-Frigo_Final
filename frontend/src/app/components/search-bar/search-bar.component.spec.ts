import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { SearchBarComponent } from './search-bar.component';
import { ProductService } from '../../core/services/product.service';
import { HomeService } from '../../core/services/home.service';
import { FilterService } from '../../core/services/filter.service';
import { MessageService } from 'primeng/api';

describe('SearchBarComponent', () => {
  let component: SearchBarComponent;
  let fixture: ComponentFixture<SearchBarComponent>;

  beforeEach(async () => {
    const productServiceSpy = jasmine.createSpyObj('ProductService', [
      'getFilteredProducts',
    ]);
    const homeServiceSpy = jasmine.createSpyObj('HomeService', ['getHomeId']);
    const filterServiceSpy = jasmine.createSpyObj('FilterService', [
      'addAllProductToChecklist',
      'removeAllProductChecklist',
    ]);
    const messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [SearchBarComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ProductService, useValue: productServiceSpy },
        { provide: HomeService, useValue: homeServiceSpy },
        { provide: FilterService, useValue: filterServiceSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    // Required input 'products' for the component
    fixture.componentRef.setInput('products', []);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
