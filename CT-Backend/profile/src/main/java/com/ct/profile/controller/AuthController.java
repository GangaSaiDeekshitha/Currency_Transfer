package com.ct.profile.controller;

import jakarta.annotation.security.PermitAll;

import jakarta.servlet.http.HttpServletResponse;

import java.time.LocalDate;

import java.util.HashMap;

import java.util.Map;

import org.springframework.http.HttpHeaders;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseCookie;

import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.web.bind.annotation.*;

import com.ct.profile.dto.LoginRequest;

import com.ct.profile.dto.RegisterRequest;

import com.ct.profile.dto.UserProfileDto;

import com.ct.profile.entity.User;

import com.ct.profile.repository.UserRepository;

import com.ct.profile.security.JwtUtil;

@RestController

@RequestMapping("/api/auth")

public class AuthController {

	private final UserRepository userRepository;

	private final PasswordEncoder passwordEncoder;

	private final JwtUtil jwtUtil;

	public AuthController(UserRepository userRepository,

			PasswordEncoder passwordEncoder,

			JwtUtil jwtUtil) {

		this.userRepository = userRepository;

		this.passwordEncoder = passwordEncoder;

		this.jwtUtil = jwtUtil;

	}

	@PostMapping("/register")

	public ResponseEntity<String> register(@RequestBody RegisterRequest request) {

		if (userRepository.existsByEmail(request.getEmail())) {

			return ResponseEntity

					.status(HttpStatus.BAD_REQUEST)

					.body("Email already registered");

		}

		User user = new User();

		user.setUsername(request.getName());

		user.setEmail(request.getEmail());

		user.setGender(request.getGender());

		user.setPhone(request.getPhone());

		user.setDob(LocalDate.parse(request.getDob()));

		user.setPassword(passwordEncoder.encode(request.getPassword()));

		userRepository.save(user);

		return ResponseEntity

				.status(HttpStatus.CREATED)

				.body("User registered successfully");

	}

	@PermitAll

	@PostMapping("/login")

	public ResponseEntity<?> login(@RequestBody LoginRequest request) {

		User user = userRepository.findByEmail(request.getEmail())

				.orElseThrow(() -> new RuntimeException("Invalid email or password"));

		if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {

			throw new RuntimeException("Invalid email or password");

		}

		String token = jwtUtil.generateToken(user.getEmail());

		Map<String, Object> response = new HashMap<>();

		response.put("token", token);

		response.put("name", user.getUsername());

		response.put("email", user.getEmail());

		return ResponseEntity.ok(response);

	}

	@GetMapping("/view-profile")

	public ResponseEntity<UserProfileDto> getProfile(Authentication authentication) {

		if (authentication == null || !authentication.isAuthenticated()) {

			throw new RuntimeException("Unauthenticated access");

		}

		String email = authentication.getName();
		User user = userRepository.findByEmail(email)

				.orElseThrow(() -> new RuntimeException("User not found"));

		UserProfileDto dto = new UserProfileDto(

				user.getId(),

				user.getUsername(),

				user.getEmail(),

				user.getPhone(),

				user.getGender(),

				user.getDob()

		);

		return ResponseEntity.ok(dto);

	}

	@PutMapping("/profile/edit")

	public ResponseEntity<?> updateProfile(

			Authentication authentication,

			@RequestBody UserProfileDto dto) {

		String emailFromToken = authentication.getName();

		User user = userRepository.findByEmail(emailFromToken)

				.orElseThrow(() -> new RuntimeException("User not found"));

		if (dto.getEmail() != null && !dto.getEmail().isBlank()) {

			user.setEmail(dto.getEmail());

		}

		if (dto.getPhone() != null && !dto.getPhone().isBlank()) {

			user.setPhone(dto.getPhone());

		}

		userRepository.save(user);


				Map.of("message", "Email and phone updated successfully")

		);

	}

	@PostMapping("/logout")

	public ResponseEntity<?> logout(HttpServletResponse response) {

		ResponseCookie cookie = ResponseCookie.from("token", "")

				.httpOnly(true)

				.path("/")

				.maxAge(0)

				.build();

		response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

		return ResponseEntity.ok("Logged out");

	}

}
