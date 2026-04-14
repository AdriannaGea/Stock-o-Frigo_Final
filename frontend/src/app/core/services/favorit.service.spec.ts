import { TestBed } from '@angular/core/testing';

import { FavoritService } from './favorit.service';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

describe('FavoritService', () => {
  let service: FavoritService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    localStorage.setItem('homeID', '1');
    TestBed.configureTestingModule({
      providers: [
        FavoritService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(FavoritService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch data from API', () => {
    service.getAllFavorite().subscribe((data) => {
      expect(data).toEqual([
        {
          id: 1,
          name: 'Test',
          productId: 1,
          brand: 'toto',
          unit: 'string',
          category: 'string',
          limit: 1,
          isCheck: true,
          favorite: true,
        },
      ]);
    });

    const req = httpMock.expectOne((req) =>
      req.url.includes('/home/1/favorites'),
    );
    expect(req.request.method).toBe('GET');
    req.flush([
      {
        id: 1,
        name: 'Test',
        productId: 1,
        brand: 'toto',
        unit: 'string',
        category: 'string',
        limit: 1,
        isCheck: true,
        favorite: true,
      },
    ]);
  });
});
