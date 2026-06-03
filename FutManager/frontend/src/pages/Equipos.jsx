import { useState, useEffect } from 'react';
import api from '../services/api';

const Equipos = () => {
    const [equipos, setEquipos] = useState([]);
    const [form, setForm] = useState({ nombre: '', liga: '', escudoUrl: '' });
    const [editId, setEditId] = useState(null);

    const loadEquipos = async () => {
        try {
            const res = await api.get('/equipos');
            setEquipos(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { loadEquipos(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put(`/equipos/${editId}`, form);
            } else {
                await api.post('/equipos', form);
            }
            setForm({ nombre: '', liga: '', escudoUrl: '' });
            setEditId(null);
            loadEquipos();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (eq) => {
        setForm({ nombre: eq.nombre, liga: eq.liga, escudoUrl: eq.escudoUrl || '' });
        setEditId(eq.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Eliminar este equipo?")) {
            try {
                await api.delete(`/equipos/${id}`);
                loadEquipos();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleImageError = (e) => {
        e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="%23555"><rect width="100%" height="100%" fill="%23222"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="12" fill="%23888">N/A</text></svg>';
    };

    return (
        <div>
            <h2 style={{ marginBottom: '24px' }}>Gestión de Equipos</h2>
            
            <div className="card" style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px' }}>{editId ? 'Editar Equipo' : 'Nuevo Equipo'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                        <label>Nombre</label>
                        <input type="text" className="form-control" required value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                        <label>Liga</label>
                        <input type="text" className="form-control" required value={form.liga} onChange={e => setForm({...form, liga: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
                        <label>URL Escudo</label>
                        <input type="text" className="form-control" value={form.escudoUrl} onChange={e => setForm({...form, escudoUrl: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <button type="submit" className="btn btn-primary">{editId ? 'Actualizar' : 'Guardar'}</button>
                        {editId && <button type="button" className="btn btn-danger" style={{marginLeft: '8px'}} onClick={() => { setEditId(null); setForm({nombre:'', liga:'', escudoUrl:''}) }}>Cancelar</button>}
                    </div>
                </form>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Escudo</th>
                            <th>Nombre</th>
                            <th>Liga</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {equipos.map(eq => (
                            <tr key={eq.id}>
                                <td>{eq.id}</td>
                                <td>{eq.escudoUrl && <img src={eq.escudoUrl} onError={handleImageError} alt={eq.nombre} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />}</td>
                                <td>{eq.nombre}</td>
                                <td>{eq.liga}</td>
                                <td>
                                    <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem', marginRight: '8px' }} onClick={() => handleEdit(eq)}>Editar</button>
                                    <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.8rem', marginRight: '8px' }} onClick={() => handleDelete(eq.id)}>Eliminar</button>
                                    <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem', background: 'linear-gradient(135deg, #FF9800, #F44336)', boxShadow: '0 4px 15px rgba(255, 152, 0, 0.3)' }} onClick={() => window.location.href = `/equipos/${eq.id}/plantilla`}>Plantilla</button>
                                </td>
                            </tr>
                        ))}
                        {equipos.length === 0 && <tr><td colSpan="5" style={{ textAlign: 'center' }}>No hay equipos registrados.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Equipos;
