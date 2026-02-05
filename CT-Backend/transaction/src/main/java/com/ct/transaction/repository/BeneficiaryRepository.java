package com.ct.transaction.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ct.transaction.entity.Beneficiary;

public interface BeneficiaryRepository
        extends JpaRepository<Beneficiary, Long> {

    Optional<Beneficiary> findByBeneficiaryIdAndUserEmail(
            Long beneficiaryId,
            String email
    );
}
