package com.futmanager.backend.service;

import com.futmanager.backend.model.Equipo;
import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.repository.EquipoRepository;
import com.futmanager.backend.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TeamAgent {

    @Autowired
    private EquipoRepository equipoRepository;

    @Autowired
    private JugadorRepository jugadorRepository;

    public String analizarPlantilla(Long equipoId) {
        Equipo equipo = equipoRepository.findById(equipoId).orElse(null);
        if (equipo == null) return "Equipo no encontrado.";

        List<Jugador> plantilla = jugadorRepository.findByEquipoId(equipoId);
        int size = plantilla.size();
        
        String analisis = "Análisis para " + equipo.getNombre() + " (" + size + " jugadores):\n";
        
        if (size < 18) {
            analisis += "- Plantilla demasiado corta. Riesgo de fatiga y lesiones. Recomendación: Fichar inmediatamente.";
        } else if (size <= 25) {
            analisis += "- Tamaño de plantilla óptimo para afrontar la temporada regular.";
        } else {
            analisis += "- Plantilla excesivamente larga. Dificultad para gestionar minutos. Recomendación: Dar salida a jugadores.";
        }

        return analisis;
    }
}
