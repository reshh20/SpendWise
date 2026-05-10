package com.reshma.spendwise.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.reshma.spendwise.model.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

}