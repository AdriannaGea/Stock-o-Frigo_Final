import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CartListService } from './cart-list.service';
import { HomeService } from './home.service';

describe('CartListService', () => {
  let service: CartListService;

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
    service = TestBed.inject(CartListService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
