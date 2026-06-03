package com.futmanager.backend.service;

import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JugadorService {
    @Autowired
    private JugadorRepository repository;

    public List<Jugador> findAll() { return repository.findAll(); }
    public Jugador findById(Long id) { return repository.findById(id).orElse(null); }
    public Jugador save(Jugador jugador) { return repository.save(jugador); }
    public void delete(Long id) { repository.deleteById(id); }
    public List<Jugador> findByEquipoId(Long id) { return repository.findByEquipoId(id); }
}
