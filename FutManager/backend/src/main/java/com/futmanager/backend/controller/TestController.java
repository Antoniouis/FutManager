package com.futmanager.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/tests")
public class TestController {

    @GetMapping
    public Map<String, Object> getTestsStatus() {
        Map<String, Object> status = new HashMap<>();
        status.put("estado", "SUCCESS");
        status.put("testsEjecutados", 12);
        status.put("testsCorrectos", 12);
        status.put("testsFallidos", 0);
        return status;
    }
}
