package com.ct.beneficiaries.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.ct.beneficiaries.dto.BeneficiaryDto;
import com.ct.beneficiaries.entity.Beneficiary;
import com.ct.beneficiaries.entity.User;
import com.ct.beneficiaries.repository.UserRepository;
import com.ct.beneficiaries.service.BeneficiaryService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/beneficiaries")
public class BeneficiaryController {

	private final BeneficiaryService service;
	private final UserRepository userRepository;

	public BeneficiaryController(BeneficiaryService service, UserRepository userRepository) {
		this.service = service;
		this.userRepository = userRepository;
	}

	@GetMapping
	public List<Beneficiary> getAll(Authentication authentication) {

		String email = authentication.getName();

		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

		return service.getAllBeneficiariesByUser(user);
	}

	@PostMapping
	public ResponseEntity<?> add(Authentication authentication, @RequestBody BeneficiaryDto dto) {

		String email = authentication.getName();

		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

		Beneficiary b = new Beneficiary();
		b.setName(dto.getName());
		b.setBankAccountNo(dto.getBankAccountNo());
		b.setBankCode(dto.getBankCode());
		b.setCurrencyCode(dto.getCurrencyCode());
		b.setCountry(dto.getCountry());
		b.setUser(user);

		try {
			service.addBeneficiary(b);
			return ResponseEntity.ok("Beneficiary added successfully");
		} catch (RuntimeException ex) {
			return ResponseEntity.badRequest().body(ex.getMessage());
		}
	}

	@PutMapping("/{id}/deactivate")
	public ResponseEntity<?> deactivate(@PathVariable Long id, Authentication authentication) {

		String email = authentication.getName();

		service.deactivateBeneficiary(id, email);

		return ResponseEntity.ok().build();
	}

	@PutMapping("/{id}/activate")
	public ResponseEntity<?> activate(@PathVariable Long id, Authentication authentication) {

		String email = authentication.getName();

		service.activateBeneficiary(id, email);

		return ResponseEntity.ok().build();
	}

	@GetMapping("/my")
	public List<Beneficiary> myBeneficiaries(Authentication authentication) {
		String email = authentication.getName();
		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
		return service.getAllBeneficiariesByUser(user);
	}

	@GetMapping("/active")
	public List<Beneficiary> getActiveBeneficiaries(Authentication authentication) {

		String email = authentication.getName();

		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

		return service.getActiveBeneficiariesByUser(user);
	}

}
