package com.futmanager.backend.service;

import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class FutCardAgent {

    @Autowired
    private JugadorRepository jugadorRepository;

    public String generarValoracionFUT(Long jugadorId) {
        Jugador jugador = jugadorRepository.findById(jugadorId).orElse(null);
        if (jugador == null) return "Jugador no encontrado.";

        Random r = new Random();
        int suggestedRating = 70 + r.nextInt(26); // 70-95
        
        String rareza = "Silver";
        if (suggestedRating >= 90) {
            rareza = "Gold Rare";
        } else if (suggestedRating >= 80) {
            rareza = "Gold";
        } else if (suggestedRating >= 75) {
            rareza = "Silver Rare";
        }

        return "El Agente IA sugiere para " + jugador.getNombre() + ":\n" +
               "- Rating Sugerido: " + suggestedRating + "\n" +
               "- Rareza Óptima: " + rareza;
    }
}
