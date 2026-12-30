package com.example.visit.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@NoArgsConstructor
@Setter
@Getter
public class DoctorSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** День недели: 1=Пн … 7=Вс (java.time.DayOfWeek) */
    @Column(nullable = false, comment = "День недели: 1=Пн … 7=Вс")
    private int dayOfWeek;

    @Column(nullable = false)
    private Instant startTime;

    @Column(nullable = false)
    private Instant endTime;

    @Column(comment = "С какого дня правило действует")
    private Instant validFrom;

    @Column(comment = "По какое число (null — бессрочно)")
    private Instant validTo;

    @Column(nullable = false, comment = "Длительность одного слота в минутах")
    private int slotDurationMinutes;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;
}
