package com.stockofrigo.backend.security;

import com.stockofrigo.backend.repository.UserRepository;
import com.stockofrigo.backend.service.UserService;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {
  private final UserRepository userRepository;
  private final UserService userService;

  public CustomUserDetailsService(UserRepository userRepository, @Lazy UserService userService) {
    this.userRepository = userRepository;
    this.userService = userService;
  }

  @Override
  public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
    return userRepository
        .findByEmail(email)
        .map(userService::toUserDetails)
        .orElseThrow(
            () -> new UsernameNotFoundException("Utilisateur non trouvé avec l'email : " + email));
  }
}
