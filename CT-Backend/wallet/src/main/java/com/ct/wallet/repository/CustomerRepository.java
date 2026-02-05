package com.ct.wallet.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.ct.wallet.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByEmail(String email);
}
