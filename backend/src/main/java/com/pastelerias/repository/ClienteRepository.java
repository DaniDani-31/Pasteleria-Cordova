package com.pastelerias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pastelerias.model.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    boolean existsByCorreo(String correo);
    Cliente findByCorreo(String correo);
}
