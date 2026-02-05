package com.ct.wallet.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.ct.wallet.repository.UserRepository;
import com.ct.wallet.repository.WalletRepository;
import com.ct.wallet.repository.AccountRepository;

import com.ct.wallet.dto.CreateWalletRequest;
import com.ct.wallet.entity.User;
import com.ct.wallet.entity.Wallet;
import com.ct.wallet.entity.Account;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/wallet")
public class WalletController {

	private final WalletRepository walletRepository;
	private final UserRepository userRepository;
	private final AccountRepository accountRepository;

	public WalletController(WalletRepository walletRepository, UserRepository userRepository,
			AccountRepository accountRepository) {
		this.walletRepository = walletRepository;
		this.userRepository = userRepository;
		this.accountRepository = accountRepository;
	}

	@PostMapping("/create-wallet")
	public ResponseEntity<?> createWallet(@RequestBody CreateWalletRequest request, Authentication authentication) {
		if (authentication == null) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
		}

		String loggedInEmail = (String) authentication.getPrincipal();

		Account account = accountRepository.findById(request.getAccountNumber()).orElse(null);

		if (account == null) {
			return ResponseEntity.badRequest().body("Invalid account number. Account does not exist.");
		}

		String accountCustomerEmail = account.getCustomer().getEmail();

		if (!loggedInEmail.equals(accountCustomerEmail)) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN)
					.body("You are not authorized to create wallet for this account");
		}

		boolean walletExists = walletRepository.existsByAccountNumber(request.getAccountNumber());

		if (walletExists) {
			return ResponseEntity.badRequest().body("Wallet already exists for this account number");
		}

		User user = userRepository.findByEmail(loggedInEmail).orElseThrow(() -> new RuntimeException("User not found"));

		Wallet wallet = new Wallet();
		wallet.setCurrency(request.getCurrency());
		wallet.setAccountNumber(request.getAccountNumber());
		wallet.setNickname(request.getNickname());
		wallet.setBalance(account.getBalance());
		wallet.setPurpose(request.getPurpose());
		wallet.setStatus("ACTIVE");
		wallet.setUser(user);

		walletRepository.save(wallet);

		return ResponseEntity.ok("Wallet created successfully");
	}

	@PostMapping("/internal/create-wallet")
	public ResponseEntity<?> internalCreateWallet(@RequestBody Map<String, String> request) {
		String accountNumber = request.get("accountNumber");
		String currency = request.get("currency");

		if (walletRepository.existsByAccountNumber(accountNumber)) {
			return ResponseEntity.ok("Wallet already exists");
		}

		Account account = accountRepository.findById(accountNumber)
				.orElseThrow(() -> new RuntimeException("Account not found"));

		Wallet wallet = new Wallet();
		wallet.setAccountNumber(accountNumber);
		wallet.setCurrency(currency);
		wallet.setBalance(BigDecimal.ZERO);
		wallet.setStatus("ACTIVE");
		wallet.setUser(account.getUser());

		walletRepository.save(wallet);

		return ResponseEntity.ok("Wallet created");
	}

	@GetMapping("/manage-wallet")
	public ResponseEntity<?> getMyWallets(Authentication authentication) {
		String email = (String) authentication.getPrincipal();

		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

		return ResponseEntity.ok(walletRepository.findByUser(user));
	}

	@GetMapping("/account/{accountNumber}")
	public ResponseEntity<?> getAccountBalance(@PathVariable String accountNumber) {
		Account account = accountRepository.findById(accountNumber).orElse(null);

		if (account == null) {
			return ResponseEntity.badRequest().body("Account not found");
		}

		return ResponseEntity.ok(Map.of("accountNumber", account.getAccountNumber(), "balance", account.getBalance()));
	}

	@GetMapping("/internal/status/{accountNumber}")
	public ResponseEntity<?> getWalletStatus(@PathVariable String accountNumber) {

		Wallet wallet = walletRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new RuntimeException("Wallet not found"));

		return ResponseEntity.ok(Map.of("status", wallet.getStatus()));
	}

	@PostMapping("/internal/debit")
	public ResponseEntity<Map<String, String>> debitWallet(@RequestBody Map<String, Object> request) {

		String accountNumber = request.get("accountNumber").toString();
		BigDecimal amount = new BigDecimal(request.get("amount").toString());

		Wallet wallet = walletRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new RuntimeException("Wallet not found"));

		if (wallet.getBalance().compareTo(amount) < 0) {
			return ResponseEntity.badRequest().body(Map.of("message", "Insufficient balance"));
		}

		wallet.setBalance(wallet.getBalance().subtract(amount));
		walletRepository.save(wallet);

		return ResponseEntity.ok(Map.of("message", "Debited successfully"));
	}

	@PostMapping("/internal/credit")
	public ResponseEntity<Map<String, String>> creditWallet(@RequestBody Map<String, Object> request) {

		String accountNumber = request.get("accountNumber").toString();
		BigDecimal amount = new BigDecimal(request.get("amount").toString());

		Wallet wallet = walletRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new RuntimeException("Wallet not found"));

		wallet.setBalance(wallet.getBalance().add(amount));
		walletRepository.save(wallet);

		return ResponseEntity.ok(Map.of("message", "Credited successfully"));
	}

	@PatchMapping("/toggle-status/{walletId}")
	public ResponseEntity<?> toggleWalletStatus(@PathVariable Long walletId, Authentication authentication) {
		String email = (String) authentication.getPrincipal();

		Wallet wallet = walletRepository.findById(walletId).orElseThrow(() -> new RuntimeException("Wallet not found"));

		if (!wallet.getUser().getEmail().equals(email)) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
		}

		if ("ACTIVE".equals(wallet.getStatus())) {
			wallet.setStatus("INACTIVE");
		} else {
			wallet.setStatus("ACTIVE");
		}

		walletRepository.save(wallet);

		return ResponseEntity.ok(Map.of("status", wallet.getStatus()));
	}

	@GetMapping("/internal/account/{accountNumber}")
	public ResponseEntity<?> validateAccount(@PathVariable String accountNumber) {
		Account account = accountRepository.findById(accountNumber).orElse(null);

		if (account == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Account not found");
		}

		Wallet wallet = walletRepository.findByAccountNumber(accountNumber).orElse(null);

		if (wallet == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Wallet not found");
		}

		return ResponseEntity.ok(
				Map.of("accountNumber", accountNumber, "currency", wallet.getCurrency(), "status", wallet.getStatus()));
	}
}
