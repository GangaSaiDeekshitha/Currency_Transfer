package com.ct.beneficiaries.service;

import java.util.List;

import com.ct.beneficiaries.entity.Beneficiary;
import com.ct.beneficiaries.entity.User;

public interface BeneficiaryService {

    List<Beneficiary> getAllBeneficiariesByUser(User user);
    List<Beneficiary> getActiveBeneficiariesByUser(User user);

    Beneficiary addBeneficiary(Beneficiary beneficiary);

    void deactivateBeneficiary(Long id, String email);
    void activateBeneficiary(Long id, String email);

}

