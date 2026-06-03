package com.futmanager.backend.controller;

import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.service.JugadorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jugadores")
public class JugadorController {
    @Autowired
    private JugadorService service;

    @GetMapping
    public List<Jugador> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Jugador> getById(@PathVariable Long id) {
        Jugador jug = service.findById(id);
        return jug != null ? ResponseEntity.ok(jug) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public Jugador create(@RequestBody Jugador jugador) { return service.save(jugador); }

    @PutMapping("/{id}")
    public ResponseEntity<Jugador> update(@PathVariable Long id, @RequestBody Jugador jugador) {
        Jugador jug = service.findById(id);
        if (jug == null) return ResponseEntity.notFound().build();
        jugador.setId(id);
        return ResponseEntity.ok(service.save(jugador));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.findById(id) == null) return ResponseEntity.notFound().build();
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/equipo/{equipoId}")
    public List<Jugador> getByEquipo(@PathVariable Long equipoId) {
        return service.findByEquipoId(equipoId);
    }

    @PutMapping("/batch")
    public List<Jugador> updateBatch(@RequestBody List<Jugador> jugadores) {
        // En una app de producción esto iría en el service (saveAll), pero como el service no expone saveAll actualmente, lo iteramos (o iteramos sobre service.save)
        for(Jugador j : jugadores) {
            service.save(j);
        }
        return jugadores;
    }
}
