package com.interviewprep.platform.service;

import com.interviewprep.platform.dto.AuthResponse;
import com.interviewprep.platform.dto.LoginRequest;
import com.interviewprep.platform.dto.RegisterRequest;
import com.interviewprep.platform.dto.UserProfileResponse;
import com.interviewprep.platform.entity.Role;
import com.interviewprep.platform.entity.User;
import com.interviewprep.platform.exception.BadRequestException;
import com.interviewprep.platform.repository.UserRepository;
import com.interviewprep.platform.security.JwtTokenProvider;
import com.interviewprep.platform.security.UserPrincipal;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    // Manual Constructor Injection
    public AuthService(AuthenticationManager authenticationManager, UserRepository userRepository,
                       PasswordEncoder passwordEncoder, JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public UserProfileResponse register(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new BadRequestException("Email address already in use.");
        }

        Role role = registerRequest.getRole();
        if (role == null) {
            role = Role.USER;
        }

        User user = User.builder()
                .name(registerRequest.getName())
                .email(registerRequest.getEmail())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .role(role)
                .build();

        User result = userRepository.save(user);

        return UserProfileResponse.builder()
                .id(result.getId())
                .name(result.getName())
                .email(result.getEmail())
                .role(result.getRole())
                .createdAt(result.getCreatedAt())
                .build();
    }

    public AuthResponse login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = tokenProvider.generateToken(authentication);
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();

        return AuthResponse.builder()
                .token(jwt)
                .id(userPrincipal.getId())
                .name(userPrincipal.getName())
                .email(userPrincipal.getEmail())
                .role(Role.valueOf(userPrincipal.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "")))
                .build();
    }
}
