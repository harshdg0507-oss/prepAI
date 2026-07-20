package com.interviewprep.platform.service;

import com.interviewprep.platform.dto.UpdateProfileRequest;
import com.interviewprep.platform.dto.UserProfileResponse;
import com.interviewprep.platform.entity.User;
import com.interviewprep.platform.exception.BadRequestException;
import com.interviewprep.platform.exception.ResourceNotFoundException;
import com.interviewprep.platform.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;

    // Manual Constructor
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getUserProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        
        return convertToResponse(user);
    }

    @Transactional
    public UserProfileResponse updateUserProfile(Long userId, UpdateProfileRequest updateProfileRequest) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        if (!user.getEmail().equalsIgnoreCase(updateProfileRequest.getEmail()) &&
                userRepository.existsByEmail(updateProfileRequest.getEmail())) {
            throw new BadRequestException("Email address already in use.");
        }

        user.setName(updateProfileRequest.getName());
        user.setEmail(updateProfileRequest.getEmail());

        User updatedUser = userRepository.save(user);
        return convertToResponse(updatedUser);
    }

    private UserProfileResponse convertToResponse(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
