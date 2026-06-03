package com.futmanager.backend.controller;

import com.futmanager.backend.model.CartaFUT;
import com.futmanager.backend.service.CartaFUTService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cartas")
public class CartaFUTController {
    @Autowired
    private CartaFUTService service;

    @GetMapping
    public List<CartaFUT> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<CartaFUT> getById(@PathVariable Long id) {
        CartaFUT carta = service.findById(id);
        return carta != null ? ResponseEntity.ok(carta) : ResponseEntity.notFound().build();
    }

    @GetMapping("/jugador/{jugadorId}")
    public ResponseEntity<CartaFUT> getByJugadorId(@PathVariable Long jugadorId) {
        CartaFUT carta = service.findByJugadorId(jugadorId);
        return carta != null ? ResponseEntity.ok(carta) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public CartaFUT create(@RequestBody CartaFUT carta) { return service.save(carta); }

    @PutMapping("/{id}")
    public ResponseEntity<CartaFUT> update(@PathVariable Long id, @RequestBody CartaFUT carta) {
        CartaFUT c = service.findById(id);
        if (c == null) return ResponseEntity.notFound().build();
        carta.setId(id);
        return ResponseEntity.ok(service.save(carta));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.findById(id) == null) return ResponseEntity.notFound().build();
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
