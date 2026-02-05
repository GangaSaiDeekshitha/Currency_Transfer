package com.ct.transaction.service;

import com.ct.transaction.dto.TransferRequestDTO;

public interface TransactionService {

    void initiateTransfer(TransferRequestDTO request);
}
