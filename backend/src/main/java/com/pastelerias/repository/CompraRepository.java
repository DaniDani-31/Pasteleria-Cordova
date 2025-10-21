package com.pastelerias.repository;

import com.pastelerias.model.Compra;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CompraRepository extends JpaRepository<Compra, Long> {
    // JpaRepository ya incluye findAll, findById, save, deleteById
}
