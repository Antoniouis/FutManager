const Footer = () => {
    return (
        <footer style={{
            background: 'var(--primary-color)',
            color: 'white',
            textAlign: 'center',
            padding: '24px',
            marginTop: 'auto'
        }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 600 }}>FUT Manager</p>
            <p style={{ margin: '0 0 8px 0', fontSize: '0.9rem', color: '#ccc' }}>Spring Boot + React + MySQL</p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#aaa' }}>&copy; {new Date().getFullYear()} FUT Manager.</p>
        </footer>
    );
};

export default Footer;
