package com.stockofrigo.backend.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import com.stockofrigo.backend.model.Home;
import com.stockofrigo.backend.model.User;
import com.stockofrigo.backend.model.UserHome;
import com.stockofrigo.backend.repository.HomeRepository;
import com.stockofrigo.backend.repository.UserHomeRepository;
import com.stockofrigo.backend.repository.UserRepository;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

class HomeServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private HomeRepository homeRepository;

    @Mock
    private UserHomeRepository userHomeRepository;

    @Mock
    private Authentication authentication;

    @Mock
    private SecurityContext securityContext;

    @InjectMocks
    private HomeService homeService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        SecurityContextHolder.setContext(securityContext);
    }

    @Test
    void testVerifyUserAccessToHome_Success() {
        Long homeId = 1L;
        String email = "test@example.com";
        User user = new User();
        user.setEmail(email);
        Home home = new Home();
        home.setId(homeId);
        UserHome userHome = new UserHome();

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getName()).thenReturn(email);
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(user));
        when(homeRepository.findById(homeId)).thenReturn(Optional.of(home));
        when(userHomeRepository.findByUserAndHome(user, home)).thenReturn(userHome);

        assertDoesNotThrow(() -> homeService.verifyUserAccessToHome(homeId));
    }

    @Test
    void testVerifyUserAccessToHome_AccessDenied_WhenUserNotInHome() {
        Long homeId = 1L;
        String email = "test@example.com";
        User user = new User();
        user.setEmail(email);
        Home home = new Home();
        home.setId(homeId);

        when(securityContext.getAuthentication()).thenReturn(authentication);
        when(authentication.getName()).thenReturn(email);
        when(userRepository.findByEmail(email)).thenReturn(Optional.of(user));
        when(homeRepository.findById(homeId)).thenReturn(Optional.of(home));
        when(userHomeRepository.findByUserAndHome(user, home)).thenReturn(null); // Brak powiązania

        assertThrows(AccessDeniedException.class, () -> homeService.verifyUserAccessToHome(homeId));
    }
}