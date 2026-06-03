package com.futmanager.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "jugadores")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Jugador {

    public Jugador(Long id, String nombre, Integer edad, String posicion, String nacionalidad, String imagenUrl, Equipo equipo) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.posicion = posicion;
        this.nacionalidad = nacionalidad;
        this.imagenUrl = imagenUrl;
        this.equipo = equipo;
        this.dorsal = 0;
        this.titular = false;
        this.posicionX = 50.0;
        this.posicionY = 50.0;
        this.ordenBanquillo = 0;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false)
    private Integer edad;

    @Column(nullable = false)
    private String posicion;

    @Column(nullable = false)
    private String nacionalidad;

    @Column(name = "imagen_url")
    private String imagenUrl;

    @ManyToOne
    @JoinColumn(name = "equipo_id", nullable = false)
    private Equipo equipo;

    @Column(name = "dorsal")
    private Integer dorsal;

    @Column(name = "titular")
    private Boolean titular;

    @Column(name = "posicion_x")
    private Double posicionX;

    @Column(name = "posicion_y")
    private Double posicionY;

    @Column(name = "orden_banquillo")
    private Integer ordenBanquillo;
}
