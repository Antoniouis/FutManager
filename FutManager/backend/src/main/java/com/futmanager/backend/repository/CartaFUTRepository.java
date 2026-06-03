package com.futmanager.backend.repository;

import com.futmanager.backend.model.CartaFUT;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartaFUTRepository extends JpaRepository<CartaFUT, Long> {
    Optional<CartaFUT> findByJugadorId(Long jugadorId);
}
