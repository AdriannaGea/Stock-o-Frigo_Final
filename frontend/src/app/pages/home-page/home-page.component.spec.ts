import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HomePageComponent } from './home-page.component';
import { HomeService } from '../../core/services/home.service';
import { ActivatedRoute } from '@angular/router';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

interface Home {
  id: number;
  name: string;
}

describe('HomePageComponent', () => {
  let component: HomePageComponent;
  let fixture: ComponentFixture<HomePageComponent>;
  let mockHomeService: jasmine.SpyObj<HomeService>;

  beforeEach(async () => {
    mockHomeService = jasmine.createSpyObj('HomeService', [
      'getHomeId',
      'getHome',
      'saveHomeId',
    ]);
    mockHomeService.getHomeId.and.returnValue(null);
    mockHomeService.getHome.and.returnValue(
      of({ id: 1, name: 'Home' } as Home),
    );

    await TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: HomeService, useValue: mockHomeService },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => '1' } },
            url: of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
