package com.futmanager.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "cartas_fut")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartaFUT {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "jugador_id", nullable = false, unique = true)
    private Jugador jugador;

    @Column(nullable = false)
    private Integer rating;

    @Column(nullable = false)
    private String rareza;

    @Column(nullable = false)
    private Integer pace;

    @Column(nullable = false)
    private Integer shooting;

    @Column(nullable = false)
    private Integer passing;

    @Column(nullable = false)
    private Integer dribbling;

    @Column(nullable = false)
    private Integer defending;

    @Column(nullable = false)
    private Integer physical;
}
