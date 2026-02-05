package com.ct.transaction.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ct.transaction.entity.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

	List<Transaction> findByInitiatedByOrderByCreatedAtDesc(String initiatedBy);

	List<Transaction> findByFromAccountNumberOrToAccountNumberOrderByCreatedAtDesc(String fromAccountNumber,
			String toAccountNumber);
}
