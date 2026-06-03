package com.futmanager.backend.controller;

import com.futmanager.backend.model.Equipo;
import com.futmanager.backend.service.EquipoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipos")
public class EquipoController {
    @Autowired
    private EquipoService service;

    @GetMapping
    public List<Equipo> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Equipo> getById(@PathVariable Long id) {
        Equipo eq = service.findById(id);
        return eq != null ? ResponseEntity.ok(eq) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public Equipo create(@RequestBody Equipo equipo) { return service.save(equipo); }

    @PutMapping("/{id}")
    public ResponseEntity<Equipo> update(@PathVariable Long id, @RequestBody Equipo equipo) {
        Equipo eq = service.findById(id);
        if (eq == null) return ResponseEntity.notFound().build();
        equipo.setId(id);
        return ResponseEntity.ok(service.save(equipo));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.findById(id) == null) return ResponseEntity.notFound().build();
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
