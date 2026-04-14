import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';
import { HomeService } from './home.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('HomeService', ['getHome', 'saveHomeId']);
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: HomeService, useValue: spy },
      ],
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should register a user', () => {
    const mockResponse = 'User registered';
    service
      .register('John', 'Doe', 'john@example.com', 'password123')
      .subscribe((res) => {
        expect(res).toBe(mockResponse);
      });

    const req = httpMock.expectOne(`${environment.apiUrl}/auth/register`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should login a user and save token', () => {
    const mockToken = 'header.payload.signature';

    service.login('john@example.com', 'password123').subscribe((res) => {
      expect(res).toBe(mockToken);
      expect(localStorage.getItem('token')).toBe(mockToken);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/auth/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockToken);
  });

  it('should get user profile', () => {
    const mockUser = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    };
    service.getUserProfile().subscribe((user) => {
      expect(user.firstname).toBe('John');
      expect(user.lastname).toBe('Doe');
      expect(user.email).toBe('john@example.com');
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/api/profile`);
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });

  it('should logout and clear token', () => {
    localStorage.setItem('token', 'some-token');
    service.logout();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('should update user profile', () => {
    const updateData = { firstname: 'Jane' };
    service.updateUserProfile(updateData).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/api/profile`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ firstName: 'Jane' });
    req.flush({});
  });
});
