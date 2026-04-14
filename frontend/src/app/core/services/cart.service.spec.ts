import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CartService } from './cart.service';
import { HomeService } from './home.service';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('HomeService', ['getHomeId']);
    spy.getHomeId.and.returnValue('1');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: HomeService, useValue: spy },
      ],
    });
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
