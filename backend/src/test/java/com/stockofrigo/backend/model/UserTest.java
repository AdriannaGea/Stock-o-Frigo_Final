package com.stockofrigo.backend.model;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDateTime;
import java.util.Collection;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.GrantedAuthority;

class UserTest {

    @Test
    void testUserGettersAndSetters() {
        User user = new User();
        user.setId(1L);
        user.setFirstName("John");
        user.setLastName("Doe");
        user.setEmail("john.doe@example.com");
        user.setPassword("password");
        LocalDateTime now = LocalDateTime.now();
        user.setCreatedAt(now);
        user.setModifiedAt(now);
        user.setLastLoginAt(now);
        user.setActive(true);
        user.setIs_superuser(false);

        assertThat(user.getId()).isEqualTo(1L);
        assertThat(user.getFirstName()).isEqualTo("John");
        assertThat(user.getLastName()).isEqualTo("Doe");
        assertThat(user.getEmail()).isEqualTo("john.doe@example.com");
        assertThat(user.getPassword()).isEqualTo("password");
        assertThat(user.getCreatedAt()).isEqualTo(now);
        assertThat(user.getModifiedAt()).isEqualTo(now);
        assertThat(user.getLastLoginAt()).isEqualTo(now);
        assertThat(user.getActive()).isTrue();
        assertThat(user.getIs_superuser()).isFalse();
    }

    @Test
    void testUserDetailsMethods() {
        User user = new User();
        user.setEmail("john.doe@example.com");
        
        assertThat(user.getUsername()).isEqualTo("john.doe@example.com");
        assertThat(user.isAccountNonExpired()).isTrue();
        assertThat(user.isAccountNonLocked()).isTrue();
        assertThat(user.isCredentialsNonExpired()).isTrue();
        assertThat(user.isEnabled()).isTrue();
    }

    @Test
    void testGetAuthoritiesWithNoRoles() {
        User user = new User();
        Collection<? extends GrantedAuthority> authorities = user.getAuthorities();
        assertThat(authorities).isEmpty();
    }
}
