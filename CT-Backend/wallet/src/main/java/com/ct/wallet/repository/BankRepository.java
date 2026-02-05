package com.ct.wallet.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.ct.wallet.entity.Bank;

public interface BankRepository extends JpaRepository<Bank, Long> {
    Optional<Bank> findByIfscCode(String ifscCode);
}
