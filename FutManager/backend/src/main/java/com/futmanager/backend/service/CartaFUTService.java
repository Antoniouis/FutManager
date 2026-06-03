package com.futmanager.backend.service;

import com.futmanager.backend.model.CartaFUT;
import com.futmanager.backend.repository.CartaFUTRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartaFUTService {
    @Autowired
    private CartaFUTRepository repository;

    public List<CartaFUT> findAll() { return repository.findAll(); }
    public CartaFUT findById(Long id) { return repository.findById(id).orElse(null); }
    public CartaFUT findByJugadorId(Long id) { return repository.findByJugadorId(id).orElse(null); }
    public CartaFUT save(CartaFUT carta) { return repository.save(carta); }
    public void delete(Long id) { repository.deleteById(id); }
}
