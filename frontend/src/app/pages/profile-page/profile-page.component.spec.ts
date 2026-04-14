import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfilePageComponent } from './profile-page.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { of, throwError, Subject } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('ProfilePageComponent', () => {
  let component: ProfilePageComponent;
  let fixture: ComponentFixture<ProfilePageComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let messageServiceSpy: jasmine.SpyObj<MessageService>;

  const mockUser = {
    firstname: 'John',
    lastname: 'Doe',
    email: 'john@example.com',
    avatarUrl: 'http://example.com/avatar.jpg',
  };

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', [
      'getCurrentUser',
      'updateUserProfile',
      'getUserProfile',
    ]);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    messageServiceSpy = jasmine.createSpyObj('MessageService', ['add']);

    (
      messageServiceSpy as unknown as { messageObserver: Subject<unknown> }
    ).messageObserver = new Subject();
    (
      messageServiceSpy as unknown as { clearObserver: Subject<unknown> }
    ).clearObserver = new Subject();

    authServiceSpy.getCurrentUser.and.returnValue(of(mockUser));
    authServiceSpy.getUserProfile.and.returnValue(of(mockUser));

    await TestBed.configureTestingModule({
      imports: [
        ProfilePageComponent,
        ReactiveFormsModule,
        BrowserAnimationsModule,
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: MessageService, useValue: messageServiceSpy },
      ],
    })
      .overrideComponent(ProfilePageComponent, {
        set: {
          providers: [{ provide: MessageService, useValue: messageServiceSpy }],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(ProfilePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with user data on ngOnInit', () => {
    expect(component.form.get('firstname')?.value).toBe(mockUser.firstname);
    expect(component.form.get('lastname')?.value).toBe(mockUser.lastname);
    expect(component.form.get('email')?.value).toBe(mockUser.email);
    expect(component.photoPreview).toBe(mockUser.avatarUrl);
    expect(component.form.get('password')?.value).toBe('********');
  });

  it('should enable field and focus when toggleEdit is called', () => {
    component.toggleEdit('firstname');
    expect(component.form.get('firstname')?.enabled).toBeTrue();
    expect(component.form.get('firstname')?.value).toBe(mockUser.firstname);
  });

  it('should validate password and confirmPassword match', () => {
    component.toggleEdit('password');
    component.form.patchValue({
      password: 'Password123!',
      confirmPassword: 'DifferentPassword123!',
    });
    expect(component.canSubmit()).toBeFalse();

    component.form.patchValue({
      confirmPassword: 'Password123!',
    });
    expect(component.canSubmit()).toBeTrue(); // Le bouton submit est bloqué
  });

  it('should call authService.updateUserProfile on submit', () => {
    authServiceSpy.updateUserProfile.and.returnValue(of({}));
    component.toggleEdit('firstname');
    component.form.patchValue({ firstname: 'Jane' });

    component.submit();

    expect(authServiceSpy.updateUserProfile).toHaveBeenCalled();
    expect(messageServiceSpy.add).toHaveBeenCalledWith(
      jasmine.objectContaining({
        severity: 'success',
      }),
    );
  });

  it('should handle error on submit', () => {
    authServiceSpy.updateUserProfile.and.returnValue(
      throwError(() => new Error('Error')),
    );
    component.toggleEdit('firstname');
    component.form.patchValue({ firstname: 'Jane' });

    component.submit();

    expect(messageServiceSpy.add).toHaveBeenCalledWith(
      jasmine.objectContaining({
        severity: 'error',
      }),
    );
  });
});
