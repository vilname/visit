package com.example.visit.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.time.LocalTime;

@Entity
@NoArgsConstructor
@Setter
@Getter
public class DoctorScheduleException {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, comment = "конкретная дата, не день недели")
    private Instant date;

    @Column(comment = "null = весь день не работает; иначе — замена на этот интервал")
    private LocalTime startTime;

    @Column
    private LocalTime endTime;

    @Column(nullable = false, comment = "Причина исключения")
    private String reason;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;
}
