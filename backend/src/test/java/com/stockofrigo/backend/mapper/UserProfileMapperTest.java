package com.stockofrigo.backend.mapper;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

import com.stockofrigo.backend.dto.UserProfileDTO;
import com.stockofrigo.backend.dto.UserProfileUpdateDTO;
import com.stockofrigo.backend.model.User;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class UserProfileMapperTest {

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserProfileMapper userProfileMapper;

    @Test
    void testToDto() {
        User user = new User();
        user.setFirstName("John");
        user.setLastName("Doe");
        user.setEmail("john.doe@example.com");

        UserProfileDTO dto = userProfileMapper.toDto(user);

        assertThat(dto.getFirstName()).isEqualTo("John");
        assertThat(dto.getLastName()).isEqualTo("Doe");
        assertThat(dto.getEmail()).isEqualTo("john.doe@example.com");
    }

    @Test
    void testUpdateEntityFromDto_BasicFields() {
        User user = new User();
        user.setFirstName("OldName");
        user.setLastName("OldLastName");
        user.setEmail("old@example.com");

        UserProfileUpdateDTO dto = new UserProfileUpdateDTO();
        dto.setFirstName("NewName");
        dto.setLastName("NewLastName");
        dto.setEmail("new@example.com");

        userProfileMapper.updateEntityFromDto(dto, user);

        assertThat(user.getFirstName()).isEqualTo("NewName");
        assertThat(user.getLastName()).isEqualTo("NewLastName");
        assertThat(user.getEmail()).isEqualTo("new@example.com");
    }

    @Test
    void testUpdateEntityFromDto_WithPassword() {
        User user = new User();
        UserProfileUpdateDTO dto = new UserProfileUpdateDTO();
        dto.setNewPassword("newPass123");
        dto.setConfirmNewPassword("newPass123");

        when(passwordEncoder.encode("newPass123")).thenReturn("encodedPass");

        userProfileMapper.updateEntityFromDto(dto, user);

        assertThat(user.getPassword()).isEqualTo("encodedPass");
    }

    @Test
    void testUpdateEntityFromDto_PasswordMismatch() {
        User user = new User();
        UserProfileUpdateDTO dto = new UserProfileUpdateDTO();
        dto.setNewPassword("newPass123");
        dto.setConfirmNewPassword("wrongPass");

        assertThatThrownBy(() -> userProfileMapper.updateEntityFromDto(dto, user))
            .isInstanceOf(IllegalArgumentException.class)
            .hasMessage("Password confirmation does not match");
    }
}
