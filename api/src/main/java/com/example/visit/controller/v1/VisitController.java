package com.example.visit.controller.v1;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
@RequestMapping("/api/v1/visit")
public class VisitController {

    @PostMapping("/create")
    public ResponseEntity<Void> create() {

        return ResponseEntity.ok().build();
    }
}
