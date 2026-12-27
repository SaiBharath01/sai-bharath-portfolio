package com.saibharath.portfolio.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "service", "Sai Bharath Portfolio API");
    }

    @GetMapping("/projects")
    public List<Map<String, String>> projects() {
        return List.of(
            Map.of("name", "Employee Management Application", "stack", "Java · Spring Boot · REST API · JDBC · MySQL",
                   "summary", "A full-stack employee management application with CRUD operations for employee records and Spring Security authentication/authorization."),
            Map.of("name", "Health Care Management Web Project", "stack", "Java · MySQL · HTML · CSS · JavaScript",
                   "summary", "A web-based healthcare system for appointment scheduling, patient records and role-based access for patients and doctors.")
        );
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> contact(@Valid @RequestBody ContactRequest request) {
        // Demo behavior: log the message. Add an email service or database persistence before production.
        System.out.printf("Portfolio contact from %s <%s>: %s%n",
                request.name(), request.email(), request.message());
        return ResponseEntity.ok(Map.of(
                "status", "received",
                "message", "Thanks for reaching out. Your message has been received.",
                "receivedAt", Instant.now().toString()
        ));
    }

    public record ContactRequest(
            @NotBlank String name,
            @NotBlank @Email String email,
            @NotBlank String message
    ) {}
}
