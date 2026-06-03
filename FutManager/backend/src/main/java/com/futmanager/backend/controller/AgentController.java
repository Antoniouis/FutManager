package com.futmanager.backend.controller;

import com.futmanager.backend.service.PlayerAgent;
import com.futmanager.backend.service.TeamAgent;
import com.futmanager.backend.service.FutCardAgent;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/agents")
public class AgentController {

    @Autowired
    private PlayerAgent playerAgent;

    @Autowired
    private TeamAgent teamAgent;

    @Autowired
    private FutCardAgent futCardAgent;

    @GetMapping("/player/{id}")
    public Map<String, String> getPlayerAnalysis(@PathVariable Long id) {
        Map<String, String> response = new HashMap<>();
        response.put("analysis", playerAgent.evaluarJugador(id));
        return response;
    }

    @GetMapping("/team/{id}")
    public Map<String, String> getTeamAnalysis(@PathVariable Long id) {
        Map<String, String> response = new HashMap<>();
        response.put("analysis", teamAgent.analizarPlantilla(id));
        return response;
    }

    @GetMapping("/futcard/{id}")
    public Map<String, String> getFutCardAnalysis(@PathVariable Long id) {
        Map<String, String> response = new HashMap<>();
        response.put("analysis", futCardAgent.generarValoracionFUT(id));
        return response;
    }
}
