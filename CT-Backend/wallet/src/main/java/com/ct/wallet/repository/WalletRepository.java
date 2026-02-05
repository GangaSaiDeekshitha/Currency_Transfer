package com.ct.wallet.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ct.wallet.entity.User;
import com.ct.wallet.entity.Wallet;

public interface WalletRepository extends JpaRepository<Wallet, Long> {

	List<Wallet> findByUser(User user);

	List<Wallet> findByUserEmail(String email);

	boolean existsByAccountNumber(String accountNumber);

	Optional<Wallet> findByAccountNumber(String accountNumber);

	Optional<Wallet> findByAccountNumberAndCurrency(String accountNumber, String currency);
}
