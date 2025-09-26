package com.crudclientes.clientes.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.crudclientes.clientes.model.Cliente;

public interface ClienteRepository extends JpaRepository <Cliente, Long> {

}