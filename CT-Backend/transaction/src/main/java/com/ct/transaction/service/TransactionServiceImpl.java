package com.ct.transaction.service;
 
import java.math.BigDecimal;

import java.util.Set;
 
import org.slf4j.Logger;

import org.slf4j.LoggerFactory;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;
 
import com.ct.transaction.client.WalletClient;

import com.ct.transaction.dto.TransferRequestDTO;

import com.ct.transaction.entity.Beneficiary;

import com.ct.transaction.entity.Transaction;

import com.ct.transaction.exception.BusinessException;

import com.ct.transaction.repository.BeneficiaryRepository;

import com.ct.transaction.repository.TransactionRepository;
 
@Service

public class TransactionServiceImpl implements TransactionService {
 
    private static final Logger log =

            LoggerFactory.getLogger(TransactionServiceImpl.class);
 
    private final TransactionRepository transactionRepository;

    private final BeneficiaryRepository beneficiaryRepository;

    private final WalletClient walletClient;
 
    private static final Set<String> BASE_CURRENCIES =

            Set.of("GBP", "USD", "EUR");
 
    public TransactionServiceImpl(

            TransactionRepository transactionRepository,

            BeneficiaryRepository beneficiaryRepository,

            WalletClient walletClient

    ) {

        this.transactionRepository = transactionRepository;

        this.beneficiaryRepository = beneficiaryRepository;

        this.walletClient = walletClient;

    }

 
    @Override

    @Transactional

    public void initiateTransfer(TransferRequestDTO request) {

    	if (!walletClient.isWalletActive(request.getFromAccountNumber())) {

    	    throw new BusinessException(

    	        "Wallet is inactive. Activate it to transfer money.");

    	}
 
 
        String email =

                SecurityContextHolder.getContext()

                        .getAuthentication()

                        .getName();
 
        // 1️⃣ Amount validation

        if (request.getDebitAmount() == null ||

        	    request.getDebitAmount().compareTo(BigDecimal.ZERO) <= 0) {

        	    throw new BusinessException("Debit amount must be > 0");

        	}
 
        	if (request.getCreditAmount() == null ||

        	    request.getCreditAmount().compareTo(BigDecimal.ZERO) <= 0) {

        	    throw new BusinessException("Credit amount must be > 0");

        	}
 
 
        // 2️⃣ Balance check

        BigDecimal balance =

                walletClient.getWalletBalance(

                        request.getFromAccountNumber());
 
        if (balance.compareTo(request.getDebitAmount()) < 0) {

            throw new BusinessException("Insufficient balance");

        }
 
 
     // =====================================================

     // 3️⃣ BENEFICIARY TRANSFER

     // =====================================================

     if (request.getBeneficiaryId() != null) {
 
         Beneficiary beneficiary =

             beneficiaryRepository

                 .findByBeneficiaryIdAndUserEmail(

                     request.getBeneficiaryId(), email)

                 .orElseThrow(() ->

                     new BusinessException("Invalid beneficiary"));
 
         String beneficiaryAcc = beneficiary.getBankAccountNo();
 
         validateCurrencyRule(

             request.getFromCurrency(),

             beneficiary.getCurrencyCode());
 
         // debit sender

         walletClient.debitWallet(

        		    request.getFromAccountNumber(),

        		    request.getDebitAmount()

        		);
 
        		walletClient.creditWallet(

        		    beneficiaryAcc,

        		    request.getCreditAmount()

        		);
 
        		saveTransaction(

        		    request.getFromAccountNumber(),

        		    beneficiaryAcc,

        		    request.getFromCurrency(),

        		    beneficiary.getCurrencyCode(),

        		    request.getDebitAmount(),

        		    request.getCreditAmount(),

        		    "BENEFICIARY_TRANSFER",

        		    email

        		);
 
 
         return;

     }
 
 
        // =====================================================

        // 4️⃣ SELF TRANSFER

        // =====================================================

        if (request.getToAccountNumber() == null) {

            throw new BusinessException(

                "toAccountNumber required for self transfer");

        }
 
        validateCurrencyRule(

            request.getFromCurrency(),

            request.getToCurrency());
 
        walletClient.debitWallet(

        	    request.getFromAccountNumber(),

        	    request.getDebitAmount()

        	);
 
        	walletClient.creditWallet(

        	    request.getToAccountNumber(),

        	    request.getCreditAmount()

        	);
 
        	saveTransaction(

        	    request.getFromAccountNumber(),

        	    request.getToAccountNumber(),

        	    request.getFromCurrency(),

        	    request.getToCurrency(),

        	    request.getDebitAmount(),

        	    request.getCreditAmount(),

        	    "SELF_TRANSFER",

        	    email

        	);
 
    }
 
    private void saveTransaction(

            String fromAcc,

            String toAcc,

            String fromCurrency,

            String toCurrency,

            BigDecimal debit,

            BigDecimal credit,

            String type,

            String email) {
 
        Transaction txn = new Transaction();

        txn.setFromAccountNumber(fromAcc);

        txn.setToAccountNumber(toAcc);

        txn.setFromCurrency(fromCurrency);

        txn.setToCurrency(toCurrency);

        txn.setDebitAmount(debit);

        txn.setCreditAmount(credit);

        txn.setExchangeRate(BigDecimal.ONE);

        txn.setTransactionType(type);

        txn.setStatus("SUCCESS");

        txn.setInitiatedBy(email);

        txn.setRemarks("Transfer successful");
 
        transactionRepository.save(txn);

    }
 
    private void validateCurrencyRule(String from, String to) {

        if (from.equals(to)) return;
 
        if (!BASE_CURRENCIES.contains(from)
&& !BASE_CURRENCIES.contains(to)) {

            throw new BusinessException(

                "Exotic to Exotic not allowed");

        }

    }

}

 