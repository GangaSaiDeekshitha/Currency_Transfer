package com.ct.transaction.controller;

import org.springframework.http.ResponseEntity;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

import com.ct.transaction.dto.TransferRequestDTO;

import com.ct.transaction.repository.TransactionRepository;

import com.ct.transaction.service.TransactionService;

@RestController

@RequestMapping("/api/transactions")

public class TransactionController {

	private final TransactionService transactionService;

	private final TransactionRepository transactionRepository;

	public TransactionController(

			TransactionService transactionService,

			TransactionRepository transactionRepository

	) {

		this.transactionService = transactionService;

		this.transactionRepository = transactionRepository;

	}

	@PostMapping("/transfer")

	public ResponseEntity<?> transfer(

			@RequestBody TransferRequestDTO request

	) {

		transactionService.initiateTransfer(request);

		return ResponseEntity.ok("Transfer successful");

	}

	// ================= USER TRANSACTION HISTORY =================

	@GetMapping("/my")

	public ResponseEntity<?> myTransactions() {

		String email =

				SecurityContextHolder.getContext()

						.getAuthentication()

						.getName();

		return ResponseEntity.ok(

				transactionRepository

						.findByInitiatedByOrderByCreatedAtDesc(email)

		);

	}

	@GetMapping("/wallet/{accountNumber}")

	public ResponseEntity<?> walletTransactions(

			@PathVariable String accountNumber

	) {

		return ResponseEntity.ok(

				transactionRepository

						.findByFromAccountNumberOrToAccountNumberOrderByCreatedAtDesc(

								accountNumber, accountNumber

						)

		);

	}

}
