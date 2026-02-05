package com.ct.wallet.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ct.wallet.entity.Account;

public interface AccountRepository extends JpaRepository<Account, String> {
}
