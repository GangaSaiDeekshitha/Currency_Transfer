package com.ct.beneficiaries.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.security.core.context.SecurityContextHolder;

import com.ct.beneficiaries.entity.Beneficiary;
import com.ct.beneficiaries.entity.User;
import com.ct.beneficiaries.repository.BeneficiaryRepository;
import com.ct.beneficiaries.repository.UserRepository;

import java.util.List;

@Service
public class BeneficiaryServiceImpl implements BeneficiaryService {

	private final BeneficiaryRepository repository;
	private final UserRepository userRepository;
	private final RestTemplate restTemplate;

	private static final String WALLET_SERVICE_URL = "http://localhost:8086/api/wallet/internal/account/";

	public BeneficiaryServiceImpl(BeneficiaryRepository repository, UserRepository userRepository) {
		this.repository = repository;
		this.userRepository = userRepository;
		this.restTemplate = new RestTemplate();
	}

	@Override
	public List<Beneficiary> getAllBeneficiariesByUser(User user) {
		return repository.findByUser(user);
	}

	@Override
	public Beneficiary addBeneficiary(Beneficiary beneficiary) {

		String token = (String) SecurityContextHolder.getContext().getAuthentication().getCredentials();

		HttpHeaders headers = new HttpHeaders();
		headers.set("Authorization", "Bearer " + token);

		HttpEntity<Void> entity = new HttpEntity<>(headers);

		try {
			restTemplate.exchange(WALLET_SERVICE_URL + beneficiary.getBankAccountNo(), HttpMethod.GET, entity,
					String.class);

		} catch (HttpClientErrorException ex) {

			if (ex.getStatusCode().value() == 404) {
				throw new RuntimeException("Account number does not exist");
			}

			if (ex.getStatusCode().value() == 401 || ex.getStatusCode().value() == 403) {
				throw new RuntimeException("Wallet service authorization failed");
			}

			throw new RuntimeException("Wallet service error: " + ex.getStatusCode());
		}

		String email = SecurityContextHolder.getContext().getAuthentication().getName();

		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

		if (repository.findByUserAndBankAccountNo(user, beneficiary.getBankAccountNo()).isPresent()) {
			throw new RuntimeException("Bank account number already exists");
		}

		beneficiary.setUser(user);
		beneficiary.setStatus("ACTIVE");

		return repository.save(beneficiary);
	}

	@Override
	public void deactivateBeneficiary(Long id, String email) {

		Beneficiary b = repository.findById(id).orElseThrow(() -> new RuntimeException("Beneficiary not found"));

		if (!b.getUser().getEmail().equals(email)) {
			throw new RuntimeException("Unauthorized");
		}

		b.setStatus("INACTIVE");
		repository.saveAndFlush(b);
	}

	@Override
	public void activateBeneficiary(Long id, String email) {

		Beneficiary b = repository.findById(id).orElseThrow(() -> new RuntimeException("Beneficiary not found"));

		if (!b.getUser().getEmail().equals(email)) {
			throw new RuntimeException("Unauthorized");
		}

		b.setStatus("ACTIVE");
		repository.saveAndFlush(b);
	}

	@Override
	public List<Beneficiary> getActiveBeneficiariesByUser(User user) {
		return repository.findByUserAndStatus(user, "ACTIVE");
	}

}
