package com.ct.beneficiaries.repository;


import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ct.beneficiaries.entity.Beneficiary;
import com.ct.beneficiaries.entity.User;

public interface BeneficiaryRepository extends JpaRepository<Beneficiary, Long> {

    List<Beneficiary> findByUser(User user);

    Optional<Beneficiary> findByUserAndBankAccountNo(User user, String bankAccountNo);
    List<Beneficiary> findByUserAndStatus(User user, String status);

}

