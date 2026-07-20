package com.interviewprep.platform.controller;

import com.interviewprep.platform.dto.UpdateProfileRequest;
import com.interviewprep.platform.dto.UserProfileResponse;
import com.interviewprep.platform.security.UserPrincipal;
import com.interviewprep.platform.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    // Manual Constructor
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getCurrentUserProfile(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        UserProfileResponse userProfile = userService.getUserProfile(userPrincipal.getId());
        return ResponseEntity.ok(userProfile);
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileResponse> updateUserProfile(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody UpdateProfileRequest updateProfileRequest) {
        UserProfileResponse updatedProfile = userService.updateUserProfile(userPrincipal.getId(), updateProfileRequest);
        return ResponseEntity.ok(updatedProfile);
    }
}
