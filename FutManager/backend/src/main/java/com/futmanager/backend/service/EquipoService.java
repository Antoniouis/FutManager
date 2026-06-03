package com.futmanager.backend.service;

import com.futmanager.backend.model.Equipo;
import com.futmanager.backend.repository.EquipoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipoService {
    @Autowired
    private EquipoRepository repository;

    public List<Equipo> findAll() { return repository.findAll(); }
    public Equipo findById(Long id) { return repository.findById(id).orElse(null); }
    public Equipo save(Equipo equipo) { return repository.save(equipo); }
    public void delete(Long id) { repository.deleteById(id); }
}
