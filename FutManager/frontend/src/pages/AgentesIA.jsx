import { useState, useEffect } from 'react';
import api from '../services/api';

const AgentesIA = () => {
    const [equipos, setEquipos] = useState([]);
    const [jugadores, setJugadores] = useState([]);

    const [selectedEquipo, setSelectedEquipo] = useState('');
    const [selectedJugador, setSelectedJugador] = useState('');

    const [playerAnalysis, setPlayerAnalysis] = useState('');
    const [teamAnalysis, setTeamAnalysis] = useState('');
    const [futCardAnalysis, setFutCardAnalysis] = useState('');

    useEffect(() => {
        api.get('/equipos').then(res => setEquipos(res.data));
        api.get('/jugadores').then(res => setJugadores(res.data));
    }, []);

    const handlePlayerAgent = async () => {
        if (!selectedJugador) return;
        const res = await api.get(`/agents/player/${selectedJugador}`);
        setPlayerAnalysis(res.data.analysis);
    };

    const handleTeamAgent = async () => {
        if (!selectedEquipo) return;
        const res = await api.get(`/agents/team/${selectedEquipo}`);
        setTeamAnalysis(res.data.analysis);
    };

    const handleFutCardAgent = async () => {
        if (!selectedJugador) return;
        const res = await api.get(`/agents/futcard/${selectedJugador}`);
        setFutCardAnalysis(res.data.analysis);
    };

    return (
        <div>
            <h2 style={{ marginBottom: '24px' }}>Agentes IA</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>

                {/* TeamAgent */}
                <div className="card">
                    <h3 style={{ color: 'var(--primary-color)', marginBottom: '16px' }}>TeamAgent</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
                        Analiza el tamaño de la plantilla y devuelve recomendaciones.
                    </p>
                    <div className="form-group">
                        <select className="form-control" value={selectedEquipo} onChange={e => setSelectedEquipo(e.target.value)}>
                            <option value="">Seleccione un Equipo</option>
                            {equipos.map(eq => <option key={eq.id} value={eq.id}>{eq.nombre}</option>)}
                        </select>
                    </div>
                    <button className="btn btn-primary" onClick={handleTeamAgent} style={{ marginBottom: '16px' }}>Analizar Equipo</button>
                    {teamAnalysis && (
                        <div style={{ background: '#000000ff', padding: '16px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                            {teamAnalysis}
                        </div>
                    )}
                </div>

                {/* PlayerAgent */}
                <div className="card">
                    <h3 style={{ color: 'var(--primary-color)', marginBottom: '16px' }}>PlayerAgent</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
                        Evalúa la edad y posición del jugador.
                    </p>
                    <div className="form-group">
                        <select className="form-control" value={selectedJugador} onChange={e => setSelectedJugador(e.target.value)}>
                            <option value="">Seleccione un Jugador</option>
                            {jugadores.map(jug => <option key={jug.id} value={jug.id}>{jug.nombre}</option>)}
                        </select>
                    </div>
                    <button className="btn btn-primary" onClick={handlePlayerAgent} style={{ marginBottom: '16px' }}>Analizar Jugador</button>
                    {playerAnalysis && (
                        <div style={{ background: '#000000ff', padding: '16px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                            {playerAnalysis}
                        </div>
                    )}
                </div>

                {/* FutCardAgent */}
                <div className="card">
                    <h3 style={{ color: 'var(--primary-color)', marginBottom: '16px' }}>FutCardAgent</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
                        Genera valoración FUT y rareza sugerida.
                    </p>
                    <div className="form-group">
                        <select className="form-control" value={selectedJugador} onChange={e => setSelectedJugador(e.target.value)}>
                            <option value="">Seleccione un Jugador</option>
                            {jugadores.map(jug => <option key={jug.id} value={jug.id}>{jug.nombre}</option>)}
                        </select>
                    </div>
                    <button className="btn btn-primary" onClick={handleFutCardAgent} style={{ marginBottom: '16px' }}>Generar Valoración</button>
                    {futCardAnalysis && (
                        <div style={{ background: '#000000ff', padding: '16px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                            {futCardAnalysis}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default AgentesIA;
