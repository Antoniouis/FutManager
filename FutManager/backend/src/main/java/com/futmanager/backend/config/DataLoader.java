package com.futmanager.backend.config;

import com.futmanager.backend.model.CartaFUT;
import com.futmanager.backend.model.Equipo;
import com.futmanager.backend.model.Jugador;
import com.futmanager.backend.repository.CartaFUTRepository;
import com.futmanager.backend.repository.EquipoRepository;
import com.futmanager.backend.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private EquipoRepository equipoRepository;

    @Autowired
    private JugadorRepository jugadorRepository;

    @Autowired
    private CartaFUTRepository cartaFUTRepository;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("Borrando datos antiguos para forzar migración a imágenes locales...");
        cartaFUTRepository.deleteAll();
        jugadorRepository.deleteAll();
        equipoRepository.deleteAll();

        if (equipoRepository.count() == 0 && jugadorRepository.count() == 0 && cartaFUTRepository.count() == 0) {
            System.out.println("Cargando datos iniciales de LaLiga...");

            // Equipos
            Equipo realMadrid = new Equipo(null, "Real Madrid", "LaLiga EA Sports", "/images/clubs/real_madrid.svg");
            Equipo barcelona = new Equipo(null, "FC Barcelona", "LaLiga EA Sports", "/images/clubs/barcelona.svg");
            Equipo atletico = new Equipo(null, "Atlético de Madrid", "LaLiga EA Sports", "/images/clubs/atletico.png");
            Equipo girona = new Equipo(null, "Girona FC", "LaLiga EA Sports", "/images/clubs/girona.png");
            Equipo realSociedad = new Equipo(null, "Real Sociedad", "LaLiga EA Sports", "/images/clubs/real_sociedad.png");
            Equipo athletic = new Equipo(null, "Athletic Club", "LaLiga EA Sports", "/images/clubs/athletic_club.png");
            Equipo betis = new Equipo(null, "Real Betis", "LaLiga EA Sports", "/images/clubs/real_betis.png");
            Equipo villarreal = new Equipo(null, "Villarreal CF", "LaLiga EA Sports", "/images/clubs/villarreal.png");
            Equipo valencia = new Equipo(null, "Valencia CF", "LaLiga EA Sports", "/images/clubs/valencia.png");
            Equipo osasuna = new Equipo(null, "CA Osasuna", "LaLiga EA Sports", "/images/clubs/osasuna.png");
            Equipo getafe = new Equipo(null, "Getafe CF", "LaLiga EA Sports", "/images/clubs/getafe.png");
            Equipo celta = new Equipo(null, "Celta de Vigo", "LaLiga EA Sports", "/images/clubs/celta.png");
            Equipo sevilla = new Equipo(null, "Sevilla FC", "LaLiga EA Sports", "/images/clubs/sevilla.png");
            Equipo mallorca = new Equipo(null, "RCD Mallorca", "LaLiga EA Sports", "/images/clubs/mallorca.png");
            Equipo alaves = new Equipo(null, "Deportivo Alavés", "LaLiga EA Sports", "/images/clubs/alaves.png");
            Equipo lasPalmas = new Equipo(null, "UD Las Palmas", "LaLiga EA Sports", "/images/clubs/las_palmas.png");
            Equipo rayo = new Equipo(null, "Rayo Vallecano", "LaLiga EA Sports", "/images/clubs/rayo_vallecano.png");
            Equipo cadiz = new Equipo(null, "Cádiz CF", "LaLiga EA Sports", "/images/clubs/cadiz.png");
            Equipo almeria = new Equipo(null, "UD Almería", "LaLiga EA Sports", "/images/clubs/almeria.png");
            Equipo granada = new Equipo(null, "Granada CF", "LaLiga EA Sports", "/images/clubs/granada.png");
            
            equipoRepository.saveAll(Arrays.asList(
                realMadrid, barcelona, atletico, girona, realSociedad, athletic, betis, villarreal,
                valencia, osasuna, getafe, celta, sevilla, mallorca, alaves, lasPalmas, rayo, cadiz, almeria, granada
            ));

            // Jugadores
            List<Jugador> jugadores = Arrays.asList(
                new Jugador(null, "Jude Bellingham", 20, "MCO", "Inglaterra", "/images/players/bellingham.png", realMadrid),
                new Jugador(null, "Vinícius Júnior", 23, "EI", "Brasil", "/images/players/vinicius.png", realMadrid),
                new Jugador(null, "Federico Valverde", 25, "MC", "Uruguay", "/images/players/valverde.png", realMadrid),
                new Jugador(null, "Thibaut Courtois", 31, "POR", "Bélgica", "/images/players/courtois.png", realMadrid),
                
                new Jugador(null, "Lamine Yamal", 16, "ED", "España", "/images/players/lamine.png", barcelona),
                new Jugador(null, "Pedri", 21, "MC", "España", "/images/players/pedri.png", barcelona),
                new Jugador(null, "Robert Lewandowski", 35, "DC", "Polonia", "/images/players/lewandowski.png", barcelona),
                new Jugador(null, "Ronald Araújo", 25, "DFC", "Uruguay", "/images/players/araujo.png", barcelona),
                
                new Jugador(null, "Antoine Griezmann", 33, "DC", "Francia", "/images/players/griezmann.png", atletico),
                new Jugador(null, "Jan Oblak", 31, "POR", "Eslovenia", "/images/players/oblak.png", atletico),
                new Jugador(null, "Rodrigo De Paul", 29, "MC", "Argentina", "/images/players/depaul.png", atletico),
                
                new Jugador(null, "Savinho", 19, "EI", "Brasil", "/images/players/savinho.png", girona),
                new Jugador(null, "Aleix García", 26, "MC", "España", "/images/players/aleix.png", girona)
            );

            jugadorRepository.saveAll(jugadores);

            // Cartas FUT
            Random r = new Random();
            for (Jugador j : jugadores) {
                int rating = (j.getNombre().equals("Jude Bellingham") || j.getNombre().equals("Vinícius Júnior") || j.getNombre().equals("Thibaut Courtois") || j.getNombre().equals("Robert Lewandowski")) ? 90 : 
                             (j.getNombre().equals("Lamine Yamal") || j.getNombre().equals("Savinho")) ? 80 : 85;
                
                String rareza = rating >= 90 ? "Gold Rare" : (rating >= 80 ? "Gold" : "Silver");

                CartaFUT carta = new CartaFUT();
                carta.setJugador(j);
                carta.setRating(rating);
                carta.setRareza(rareza);
                carta.setPace(r.nextInt(20) + 70);
                carta.setShooting(r.nextInt(20) + 70);
                carta.setPassing(r.nextInt(20) + 70);
                carta.setDribbling(r.nextInt(20) + 70);
                carta.setDefending(r.nextInt(20) + 60);
                carta.setPhysical(r.nextInt(20) + 60);
                cartaFUTRepository.save(carta);
            }

            System.out.println("Datos iniciales cargados correctamente.");
        }

        // Migración de /assets/ a /images/ para registros existentes
        List<Equipo> equiposDB = equipoRepository.findAll();
        for (Equipo e : equiposDB) {
            if (e.getEscudoUrl() != null && e.getEscudoUrl().contains("/assets/")) {
                e.setEscudoUrl(e.getEscudoUrl().replace("/assets/", "/images/"));
                equipoRepository.save(e);
            }
        }
        
        List<Jugador> jugadoresDB = jugadorRepository.findAll();
        for (Jugador j : jugadoresDB) {
            if (j.getImagenUrl() != null && j.getImagenUrl().contains("/assets/")) {
                j.setImagenUrl(j.getImagenUrl().replace("/assets/", "/images/"));
                jugadorRepository.save(j);
            }
        }
    }
}
