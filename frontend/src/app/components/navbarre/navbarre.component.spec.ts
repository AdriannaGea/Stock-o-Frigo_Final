import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NavbarreComponent } from './navbarre.component';
import { HomeService } from '../../core/services/home.service';
import { AuthService } from '../../core/services/auth.service';

describe('NavbarreComponent', () => {
  let component: NavbarreComponent;
  let fixture: ComponentFixture<NavbarreComponent>;

  beforeEach(async () => {
    const homeServiceSpy = jasmine.createSpyObj('HomeService', [
      'removeHomeId',
    ]);
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['clearToken']);

    await TestBed.configureTestingModule({
      imports: [NavbarreComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: HomeService, useValue: homeServiceSpy },
        { provide: AuthService, useValue: authServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
