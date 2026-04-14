import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FavoritPageComponent } from './favorit-page.component';
import { FavoritService } from '../../core/services/favorit.service';
import { FilterService } from '../../core/services/filter.service';
import { HomeService } from '../../core/services/home.service';
import { MessageService } from 'primeng/api';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

describe('FavoritPageComponent', () => {
  let component: FavoritPageComponent;
  let fixture: ComponentFixture<FavoritPageComponent>;
  let mockFavoritService: jasmine.SpyObj<FavoritService>;
  let mockFilterService: jasmine.SpyObj<FilterService>;
  let mockHomeService: jasmine.SpyObj<HomeService>;
  let mockMessageService: jasmine.SpyObj<MessageService>;

  beforeEach(async () => {
    mockFavoritService = jasmine.createSpyObj('FavoritService', [
      'getAllFavorite',
      'addFavorite',
      'removeProductFromFavorite',
    ]);
    mockFavoritService.getAllFavorite.and.returnValue(of([]));
    mockFilterService = jasmine.createSpyObj('FilterService', [
      'productCheckList',
      'removeAllProductChecklist',
    ]);
    mockHomeService = jasmine.createSpyObj('HomeService', ['getHomeId']);
    mockMessageService = jasmine.createSpyObj('MessageService', ['add']);

    await TestBed.configureTestingModule({
      imports: [FavoritPageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: FavoritService, useValue: mockFavoritService },
        { provide: FilterService, useValue: mockFilterService },
        { provide: HomeService, useValue: mockHomeService },
        { provide: MessageService, useValue: mockMessageService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FavoritPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
