package com.stockofrigo.backend.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import com.stockofrigo.backend.model.User;
import com.stockofrigo.backend.repository.UserRepository;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    @Test
    void testRegisterUser_Success() {
        when(userRepository.existsByEmail("test@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("hashed_password");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User registered = userService.registerUser("John", "Doe", "test@example.com", "password");

        assertThat(registered.getEmail()).isEqualTo("test@example.com");
        assertThat(registered.getFirstName()).isEqualTo("John");
        assertThat(registered.getPassword()).isEqualTo("hashed_password");
        verify(userRepository).save(any(User.class));
    }

    @Test
    void testRegisterUser_EmailAlreadyExists() {
        when(userRepository.existsByEmail("test@example.com")).thenReturn(true);

        assertThatThrownBy(() -> userService.registerUser("John", "Doe", "test@example.com", "password"))
            .isInstanceOf(RuntimeException.class)
            .hasMessage("Cet email est déjà utilisé");
    }

    @Test
    void testGetByEmailOrThrow_Success() {
        User user = new User();
        user.setEmail("test@example.com");
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));

        User found = userService.getByEmailOrThrow("test@example.com");

        assertThat(found.getEmail()).isEqualTo("test@example.com");
    }

    @Test
    void testGetByEmailOrThrow_NotFound() {
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.getByEmailOrThrow("test@example.com"))
            .isInstanceOf(ResponseStatusException.class)
            .hasFieldOrPropertyWithValue("status", HttpStatus.NOT_FOUND);
    }

    @Test
    void testChangePassword_Success() {
        User user = new User();
        user.setPassword("old_hashed_password");
        
        when(passwordEncoder.matches("old_password", "old_hashed_password")).thenReturn(true);
        when(passwordEncoder.encode("new_password")).thenReturn("new_hashed_password");

        userService.changePassword(user, "old_password", "new_password");

        assertThat(user.getPassword()).isEqualTo("new_hashed_password");
        verify(userRepository).save(user);
    }

    @Test
    void testChangePassword_IncorrectCurrentPassword() {
        User user = new User();
        user.setPassword("old_hashed_password");
        
        when(passwordEncoder.matches("wrong_password", "old_hashed_password")).thenReturn(false);

        assertThatThrownBy(() -> userService.changePassword(user, "wrong_password", "new_password"))
            .isInstanceOf(ResponseStatusException.class)
            .hasFieldOrPropertyWithValue("status", HttpStatus.BAD_REQUEST);
    }

    @Test
    void testToUserDetails_DefaultRole() {
        User user = new User();
        user.setEmail("user@example.com");
        user.setPassword("pass");
        user.setIs_superuser(false);

        UserDetails details = userService.toUserDetails(user);

        assertThat(details.getUsername()).isEqualTo("user@example.com");
        assertThat(details.getAuthorities().stream().map(GrantedAuthority::getAuthority))
            .containsExactly("ROLE_USER");
    }

    @Test
    void testToUserDetails_SuperUserRole() {
        User user = new User();
        user.setEmail("admin@example.com");
        user.setPassword("pass");
        user.setIs_superuser(true);

        UserDetails details = userService.toUserDetails(user);

        assertThat(details.getAuthorities().stream().map(GrantedAuthority::getAuthority))
            .containsExactlyInAnyOrder("ROLE_USER", "ROLE_ADMIN");
    }
}
