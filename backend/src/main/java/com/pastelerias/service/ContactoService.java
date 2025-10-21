package com.pastelerias.service;

import com.pastelerias.model.Contacto;
import com.pastelerias.repository.ContactoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ContactoService {

    private final ContactoRepository contactoRepository;

    public ContactoService(ContactoRepository contactoRepository) {
        this.contactoRepository = contactoRepository;
    }

    public List<Contacto> findAll() {
        return contactoRepository.findAll();
    }

    public Optional<Contacto> findById(Long id) {
        return contactoRepository.findById(id);
    }

    public Contacto save(Contacto contacto) {
        return contactoRepository.save(contacto);
    }

    public void deleteById(Long id) {
        contactoRepository.deleteById(id);
    }
}
