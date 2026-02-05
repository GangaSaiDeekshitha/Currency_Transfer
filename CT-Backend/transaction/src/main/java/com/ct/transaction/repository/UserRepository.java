package com.ct.transaction.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

import com.ct.transaction.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

	Optional<User> findByEmail(String email);

	boolean existsByEmail(String email);
}
