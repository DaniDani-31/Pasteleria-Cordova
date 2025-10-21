package com.pastelerias.controller;

import com.pastelerias.model.Contacto;
import com.pastelerias.repository.ContactoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contacto")
@CrossOrigin(origins = "http://localhost:3000")
public class ContactoController {

    @Autowired
    private ContactoRepository contactoRepository;

    @GetMapping
    public List<Contacto> listarContactos() {
        return contactoRepository.findAll();
    }

    @GetMapping("/{id}")
    public Contacto obtenerContacto(@PathVariable Long id) {
        return contactoRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Contacto crearContacto(@RequestBody Contacto contacto) {
        return contactoRepository.save(contacto);
    }

    @DeleteMapping("/{id}")
    public void eliminarContacto(@PathVariable Long id) {
        contactoRepository.deleteById(id);
    }
}
