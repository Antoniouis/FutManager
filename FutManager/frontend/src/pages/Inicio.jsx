import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Inicio = () => {
    const [stats, setStats] = useState({ equipos: 0, jugadores: 0, cartas: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [eq, jug, cart] = await Promise.all([
                    api.get('/equipos'),
                    api.get('/jugadores'),
                    api.get('/cartas')
                ]);
                setStats({
                    equipos: eq.data.length,
                    jugadores: jug.data.length,
                    cartas: cart.data.length
                });
            } catch (error) {
                console.error("Error fetching stats", error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <div style={{
                position: 'relative',
                background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.9) 0%, rgba(12, 16, 28, 0.9) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0, 229, 255, 0.2)',
                color: 'white',
                padding: '80px 40px',
                borderRadius: '24px',
                textAlign: 'center',
                marginBottom: '48px',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(0, 229, 255, 0.05)',
                overflow: 'hidden'
            }}>
                {/* Background glow effects */}
                <div style={{
                    position: 'absolute',
                    top: '-50%', left: '-10%',
                    width: '300px', height: '300px',
                    background: 'radial-gradient(circle, rgba(124, 58, 237, 0.3) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    zIndex: 0
                }}/>
                <div style={{
                    position: 'absolute',
                    bottom: '-50%', right: '-10%',
                    width: '300px', height: '300px',
                    background: 'radial-gradient(circle, rgba(0, 229, 255, 0.2) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    zIndex: 0
                }}/>
                
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <h1 style={{ 
                        fontSize: '4.5rem', 
                        margin: '0 0 16px 0',
                        background: 'linear-gradient(to right, #FFFFFF, var(--primary-color))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: 800,
                        letterSpacing: '-1px'
                    }}>
                        FUT Manager
                    </h1>
                    <p style={{ 
                        fontSize: '1.4rem', 
                        margin: '0 0 40px 0', 
                        color: 'var(--text-secondary)',
                        fontWeight: 400
                    }}>
                        Plataforma inteligente de gestión deportiva. <br/>
                        Forjada para el futuro del fútbol competitivo.
                    </p>
                    <Link to="/equipos" className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.2rem', borderRadius: '12px' }}>
                        Inicializar Sistema
                    </Link>
                </div>
            </div>

            {/* Stats Cards Section */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '32px' 
            }}>
                <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--primary-color)', boxShadow: '0 0 15px var(--primary-color)' }}/>
                    <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Equipos Activos</h3>
                    <p style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, textShadow: '0 0 20px rgba(0, 229, 255, 0.4)' }}>
                        {stats.equipos}
                    </p>
                </div>
                <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--secondary-color)', boxShadow: '0 0 15px var(--secondary-color)' }}/>
                    <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Plantilla Total</h3>
                    <p style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, textShadow: '0 0 20px rgba(124, 58, 237, 0.4)' }}>
                        {stats.jugadores}
                    </p>
                </div>
                <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--accent-color)', boxShadow: '0 0 15px var(--accent-color)' }}/>
                    <h3 style={{ color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>Cartas Generadas</h3>
                    <p style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, textShadow: '0 0 20px rgba(0, 255, 179, 0.4)' }}>
                        {stats.cartas}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Inicio;
