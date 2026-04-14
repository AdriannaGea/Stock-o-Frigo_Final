import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SettingsHomePageComponent } from './settings-home-page.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HomeService } from '../../core/services/home.service';
import { of } from 'rxjs';
import { Router } from '@angular/router';

interface Home {
  id: number;
  name: string;
}

describe('SettingsHomePageComponent', () => {
  let component: SettingsHomePageComponent;
  let fixture: ComponentFixture<SettingsHomePageComponent>;
  let mockHomeService: jasmine.SpyObj<HomeService>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockHomeService = jasmine.createSpyObj('HomeService', [
      'getHome',
      'createHome',
      'saveHomeId',
    ]);
    mockHomeService.getHome.and.returnValue(
      of({ id: 1, name: 'Home' } as Home),
    );
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [SettingsHomePageComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: HomeService, useValue: mockHomeService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingsHomePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
