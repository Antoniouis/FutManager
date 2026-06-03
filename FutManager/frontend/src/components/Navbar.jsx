import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const links = [
        { path: '/', label: 'Inicio' },
        { path: '/equipos', label: 'Equipos' },
        { path: '/jugadores', label: 'Jugadores' },
        { path: '/cartas', label: 'Cartas FUT' },
        { path: '/tests', label: 'Tests' },
        { path: '/agentes', label: 'Agentes IA' },
    ];

    return (
        <nav style={{
            background: 'rgba(7, 11, 20, 0.6)',
            backdropFilter: 'blur(15px)',
            borderBottom: '1px solid rgba(0, 229, 255, 0.2)',
            padding: '16px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 30px rgba(0, 229, 255, 0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <h1 style={{ 
                margin: 0, 
                fontSize: '1.8rem', 
                fontWeight: 700,
                background: 'linear-gradient(90deg, var(--primary-color), var(--accent-color))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '1px',
                textShadow: '0 0 20px rgba(0, 229, 255, 0.3)'
            }}>
                FUT Manager
            </h1>
            <div style={{ display: 'flex', gap: '8px' }}>
                {links.map(link => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link 
                            key={link.path} 
                            to={link.path}
                            style={{
                                color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
                                textDecoration: 'none',
                                fontWeight: 600,
                                padding: '8px 16px',
                                borderRadius: '8px',
                                background: isActive ? 'rgba(0, 229, 255, 0.1)' : 'transparent',
                                border: `1px solid ${isActive ? 'rgba(0, 229, 255, 0.3)' : 'transparent'}`,
                                transition: 'all 0.3s ease',
                                textTransform: 'uppercase',
                                fontSize: '0.9rem',
                                letterSpacing: '0.5px'
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.target.style.color = 'var(--text-primary)';
                                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.target.style.color = 'var(--text-secondary)';
                                    e.target.style.background = 'transparent';
                                }
                            }}
                        >
                            {link.label}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default Navbar;
