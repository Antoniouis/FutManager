import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div style={{ textAlign: 'center', padding: '64px 0' }}>
            <h1 style={{ fontSize: '4rem', color: 'var(--primary-color)', margin: '0 0 16px 0' }}>404</h1>
            <h2 style={{ fontSize: '2rem', margin: '0 0 32px 0' }}>Página no encontrada</h2>
            <Link to="/" className="btn btn-primary">Volver al inicio</Link>
        </div>
    );
};

export default NotFound;
