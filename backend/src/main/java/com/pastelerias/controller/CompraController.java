package com.pastelerias.controller;

import com.pastelerias.model.Compra;
import com.pastelerias.repository.CompraRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/compras")
@CrossOrigin(origins = "http://localhost:3000")
public class CompraController {

    @Autowired
    private CompraRepository compraRepository;

    @GetMapping
    public List<Compra> listarCompras() {
        return compraRepository.findAll();
    }

    @GetMapping("/{id}")
    public Compra obtenerCompra(@PathVariable Long id) {
        return compraRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Compra crearCompra(@RequestBody Compra compra) {
        return compraRepository.save(compra);
    }

    @DeleteMapping("/{id}")
    public void eliminarCompra(@PathVariable Long id) {
        compraRepository.deleteById(id);
    }
}
