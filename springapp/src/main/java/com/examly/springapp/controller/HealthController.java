package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
@CrossOrigin(origins = "http://localhost:8081")
public class HealthController {

    @GetMapping
    public Map<String, String> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "Backend is running");
        response.put("message", "Connection successful");
        response.put("timestamp", java.time.LocalDateTime.now().toString());
        return response;
    }
}