import { useState, useEffect } from 'react';
import api from '../services/api';
import './CartasFUT.css';

const CartasFUT = () => {
    const [cartas, setCartas] = useState([]);
    const [jugadores, setJugadores] = useState([]);
    const [viewMode, setViewMode] = useState('cards');
    const [form, setForm] = useState({ jugadorId: '', rating: '', rareza: '', pace: '', shooting: '', passing: '', dribbling: '', defending: '', physical: '' });
    const [editId, setEditId] = useState(null);

    const loadData = async () => {
        try {
            const [carRes, jugRes] = await Promise.all([api.get('/cartas'), api.get('/jugadores')]);
            setCartas(carRes.data);
            setJugadores(jugRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { loadData(); }, []);

    const getCardClass = (rareza) => {
        switch (rareza.toLowerCase()) {
            case 'gold rare': return 'card-gold-rare';
            case 'gold': return 'card-gold';
            case 'silver rare': return 'card-silver-rare';
            case 'silver': return 'card-silver';
            case 'icon': return 'card-icon';
            case 'hero': return 'card-hero';
            case 'tots': return 'card-tots';
            case 'totw': return 'card-totw';
            default: return 'card-gold';
        }
    };

    const handleImageError = (e) => {
        e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="%23555"><rect width="100%" height="100%" fill="%23222"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="%23888">N/A</text></svg>';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...form, jugador: { id: form.jugadorId } };
        try {
            if (editId) {
                await api.put(`/cartas/${editId}`, payload);
            } else {
                await api.post('/cartas', payload);
            }
            setForm({ jugadorId: '', rating: '', rareza: '', pace: '', shooting: '', passing: '', dribbling: '', defending: '', physical: '' });
            setEditId(null);
            loadData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Eliminar esta carta FUT?")) {
            try {
                await api.delete(`/cartas/${id}`);
                loadData();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ margin: 0 }}>Gestión de Cartas FUT</h2>
                <div>
                    <button className={`btn ${viewMode === 'cards' ? 'btn-primary' : ''}`} style={{ marginRight: '8px' }} onClick={() => setViewMode('cards')}>Vista Cartas</button>
                    <button className={`btn ${viewMode === 'table' ? 'btn-primary' : ''}`} onClick={() => setViewMode('table')}>Vista Tabla</button>
                </div>
            </div>

            <div className="card" style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>{editId ? 'Editar Carta Especial' : 'Sintetizar Nueva Carta'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px', alignItems: 'end' }}>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label>Jugador</label>
                        <select className="form-control" required value={form.jugadorId} onChange={e => setForm({...form, jugadorId: e.target.value})}>
                            <option value="">Seleccione Jugador</option>
                            {jugadores.map(j => <option key={j.id} value={j.id}>{j.nombre}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Rating</label>
                        <input type="number" className="form-control" required min="1" max="99" value={form.rating} onChange={e => setForm({...form, rating: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label>Rareza</label>
                        <select className="form-control" required value={form.rareza} onChange={e => setForm({...form, rareza: e.target.value})}>
                            <option value="">Seleccione</option>
                            <option value="Gold Rare">Gold Rare</option>
                            <option value="Gold">Gold</option>
                            <option value="Silver Rare">Silver Rare</option>
                            <option value="Silver">Silver</option>
                            <option value="ICON">ICON</option>
                            <option value="HERO">HERO</option>
                            <option value="TOTS">TOTS</option>
                            <option value="TOTW">TOTW</option>
                        </select>
                    </div>
                    <div className="form-group"><label>PAC</label><input type="number" className="form-control" required value={form.pace} onChange={e => setForm({...form, pace: e.target.value})} /></div>
                    <div className="form-group"><label>SHO</label><input type="number" className="form-control" required value={form.shooting} onChange={e => setForm({...form, shooting: e.target.value})} /></div>
                    <div className="form-group"><label>PAS</label><input type="number" className="form-control" required value={form.passing} onChange={e => setForm({...form, passing: e.target.value})} /></div>
                    <div className="form-group"><label>DRI</label><input type="number" className="form-control" required value={form.dribbling} onChange={e => setForm({...form, dribbling: e.target.value})} /></div>
                    <div className="form-group"><label>DEF</label><input type="number" className="form-control" required value={form.defending} onChange={e => setForm({...form, defending: e.target.value})} /></div>
                    <div className="form-group"><label>PHY</label><input type="number" className="form-control" required value={form.physical} onChange={e => setForm({...form, physical: e.target.value})} /></div>
                    
                    <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '16px' }}>
                        <button type="submit" className="btn btn-primary">{editId ? 'Actualizar Matriz' : 'Sintetizar'}</button>
                    </div>
                </form>
            </div>

            {viewMode === 'cards' ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', justifyItems: 'center' }}>
                    {cartas.map(c => (
                        <div key={c.id} className="fut-card-container">
                            <div className={`fut-card ${getCardClass(c.rareza)}`}>
                                <div className="fut-card-top">
                                    <div className="fut-card-info">
                                        <div className="fut-card-rating">{c.rating}</div>
                                        <div className="fut-card-position">{c.jugador?.posicion}</div>
                                        <img className="fut-card-flag" src={`/images/flags/${c.jugador?.nacionalidad?.toLowerCase()}.png`} onError={handleImageError} alt={c.jugador?.nacionalidad} />
                                        {c.jugador?.equipo?.escudoUrl && <img className="fut-card-club" src={c.jugador.equipo.escudoUrl} onError={handleImageError} alt="Escudo" />}
                                    </div>
                                    <div className="fut-card-image">
                                        <img src={c.jugador?.imagenUrl || '/images/players/placeholder.png'} onError={handleImageError} alt={c.jugador?.nombre} />
                                    </div>
                                </div>
                                <div className="fut-card-bottom">
                                    <div className="fut-card-name">{c.jugador?.nombre.split(" ").pop()}</div>
                                    <div className="fut-card-stats">
                                        <div className="stats-col">
                                            <div className="stat-row"><span className="stat-val">{c.pace}</span><span className="stat-name">PAC</span></div>
                                            <div className="stat-row"><span className="stat-val">{c.shooting}</span><span className="stat-name">SHO</span></div>
                                            <div className="stat-row"><span className="stat-val">{c.passing}</span><span className="stat-name">PAS</span></div>
                                        </div>
                                        <div className="stats-col">
                                            <div className="stat-row"><span className="stat-val">{c.dribbling}</span><span className="stat-name">DRI</span></div>
                                            <div className="stat-row"><span className="stat-val">{c.defending}</span><span className="stat-name">DEF</span></div>
                                            <div className="stat-row"><span className="stat-val">{c.physical}</span><span className="stat-name">PHY</span></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div style={{ textAlign: 'center', marginTop: '16px' }}>
                                <button className="btn btn-danger" style={{ fontSize: '0.8rem', padding: '6px 16px' }} onClick={() => handleDelete(c.id)}>Eliminar</button>
                            </div>
                        </div>
                    ))}
                    {cartas.length === 0 && <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)' }}>No hay matrices FUT activas en el sistema.</p>}
                </div>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Jugador</th>
                                <th>Rating</th>
                                <th>Rareza</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartas.map(c => (
                                <tr key={c.id}>
                                    <td>{c.jugador?.nombre}</td>
                                    <td><span style={{ fontWeight: 800, color: 'var(--primary-color)' }}>{c.rating}</span></td>
                                    <td><span style={{ padding: '4px 8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.8rem' }}>{c.rareza}</span></td>
                                    <td>
                                        <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => handleDelete(c.id)}>Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                            {cartas.length === 0 && <tr><td colSpan="4" style={{ textAlign: 'center' }}>No hay registros.</td></tr>}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default CartasFUT;
