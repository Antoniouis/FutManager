package com.futmanager.backend.service;

import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PlayerAgent {

    @Autowired
    private JugadorRepository jugadorRepository;

    public String evaluarJugador(Long id) {
        Jugador jugador = jugadorRepository.findById(id).orElse(null);
        if (jugador == null) return "Jugador no encontrado.";

        String evaluacion = "Evaluación para " + jugador.getNombre() + ":\n";
        
        if (jugador.getEdad() < 22) {
            evaluacion += "- Gran proyección, joven promesa.\n";
        } else if (jugador.getEdad() <= 29) {
            evaluacion += "- En el pico de su carrera.\n";
        } else {
            evaluacion += "- Jugador experimentado, aporta veteranía.\n";
        }

        switch (jugador.getPosicion().toUpperCase()) {
            case "POR": evaluacion += "- Clave para la seguridad defensiva y los reflejos bajo palos."; break;
            case "DFC": case "LI": case "LD": evaluacion += "- Fundamental en la línea defensiva para evitar goles."; break;
            case "MC": case "MCD": case "MCO": evaluacion += "- El motor del equipo, debe asegurar posesión y distribución."; break;
            case "DC": case "EI": case "ED": evaluacion += "- Encargado de la finalización y el desborde ofensivo."; break;
            default: evaluacion += "- Posición versátil."; break;
        }

        return evaluacion;
    }
}
