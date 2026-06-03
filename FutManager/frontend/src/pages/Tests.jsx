import { useState, useEffect } from 'react';
import api from '../services/api';

const Tests = () => {
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTests = async () => {
            try {
                const response = await api.get('/tests');
                setStatus(response.data);
            } catch (error) {
                console.error("Error fetching tests", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTests();
    }, []);

    if (loading) return <div style={{textAlign: 'center', padding: '40px'}}>Cargando información...</div>;
    if (!status) return <div style={{color: 'var(--error-color)', padding: '40px'}}>Error al cargar estado de tests.</div>;

    const isSuccess = status.estado === 'SUCCESS';

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '24px' }}>Estado de Tests Unitarios</h2>
            
            <div className="card" style={{ 
                borderTop: `4px solid ${isSuccess ? 'var(--success-color)' : 'var(--error-color)'}`
            }}>
                <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Estado:</span>
                    <span style={{ 
                        fontSize: '1.2rem', 
                        fontWeight: 700, 
                        color: isSuccess ? 'var(--success-color)' : 'var(--error-color)' 
                    }}>
                        {status.estado}
                    </span>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '16px 0' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Tests ejecutados:</span>
                        <span style={{ fontWeight: 600 }}>{status.testsEjecutados}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Tests correctos:</span>
                        <span style={{ fontWeight: 600, color: 'var(--success-color)' }}>{status.testsCorrectos}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Tests fallidos:</span>
                        <span style={{ fontWeight: 600, color: status.testsFallidos > 0 ? 'var(--error-color)' : 'var(--success-color)' }}>
                            {status.testsFallidos}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tests;
