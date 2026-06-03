package com.futmanager.backend.service;

import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.repository.JugadorRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class PlayerAgentTest {

    @Mock
    private JugadorRepository jugadorRepository;

    @InjectMocks
    private PlayerAgent playerAgent;

    @Test
    public void testEvaluarJugador() {
        Jugador j = new Jugador();
        j.setId(1L);
        j.setNombre("Jude");
        j.setEdad(20);
        j.setPosicion("MCO");

        when(jugadorRepository.findById(1L)).thenReturn(Optional.of(j));

        String evaluacion = playerAgent.evaluarJugador(1L);

        assertTrue(evaluacion.contains("Jude"));
        assertTrue(evaluacion.contains("joven promesa"));
        assertTrue(evaluacion.contains("motor del equipo"));
    }
}
