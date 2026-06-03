import { useState, useEffect } from 'react';
import api from '../services/api';

const Jugadores = () => {
    const [jugadores, setJugadores] = useState([]);
    const [equipos, setEquipos] = useState([]);
    const [form, setForm] = useState({ nombre: '', edad: '', posicion: '', nacionalidad: '', imagenUrl: '', equipoId: '' });
    const [editId, setEditId] = useState(null);

    const loadData = async () => {
        try {
            const [jugRes, eqRes] = await Promise.all([api.get('/jugadores'), api.get('/equipos')]);
            setJugadores(jugRes.data);
            setEquipos(eqRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => { loadData(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            ...form,
            equipo: { id: form.equipoId }
        };
        try {
            if (editId) {
                await api.put(`/jugadores/${editId}`, payload);
            } else {
                await api.post('/jugadores', payload);
            }
            setForm({ nombre: '', edad: '', posicion: '', nacionalidad: '', imagenUrl: '', equipoId: '' });
            setEditId(null);
            loadData();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (j) => {
        setForm({
            nombre: j.nombre,
            edad: j.edad,
            posicion: j.posicion,
            nacionalidad: j.nacionalidad || '',
            imagenUrl: j.imagenUrl || '',
            equipoId: j.equipo ? j.equipo.id : ''
        });
        setEditId(j.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Eliminar este jugador?")) {
            try {
                await api.delete(`/jugadores/${id}`);
                loadData();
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
            <h2 style={{ marginBottom: '24px' }}>Gestión de Jugadores</h2>
            
            <div className="card" style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px' }}>{editId ? 'Editar Jugador' : 'Nuevo Jugador'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'end' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Nombre</label>
                        <input type="text" className="form-control" required value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Edad</label>
                        <input type="number" className="form-control" required min="15" value={form.edad} onChange={e => setForm({...form, edad: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Posición</label>
                        <select className="form-control" required value={form.posicion} onChange={e => setForm({...form, posicion: e.target.value})}>
                            <option value="">Seleccione</option>
                            <option value="POR">POR</option>
                            <option value="DFC">DFC</option>
                            <option value="LD">LD</option>
                            <option value="LI">LI</option>
                            <option value="MCD">MCD</option>
                            <option value="MC">MC</option>
                            <option value="MCO">MCO</option>
                            <option value="EI">EI</option>
                            <option value="ED">ED</option>
                            <option value="DC">DC</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Nacionalidad</label>
                        <input type="text" className="form-control" required value={form.nacionalidad} onChange={e => setForm({...form, nacionalidad: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label>Equipo</label>
                        <select className="form-control" required value={form.equipoId} onChange={e => setForm({...form, equipoId: e.target.value})}>
                            <option value="">Seleccione</option>
                            {equipos.map(eq => <option key={eq.id} value={eq.id}>{eq.nombre}</option>)}
                        </select>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0, gridColumn: '1 / -1' }}>
                        <label>URL Imagen</label>
                        <input type="text" className="form-control" value={form.imagenUrl} onChange={e => setForm({...form, imagenUrl: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1', marginTop: '16px' }}>
                        <button type="submit" className="btn btn-primary">{editId ? 'Actualizar' : 'Guardar'}</button>
                        {editId && <button type="button" className="btn btn-danger" style={{marginLeft: '8px'}} onClick={() => { setEditId(null); setForm({nombre:'', edad:'', posicion:'', nacionalidad:'', imagenUrl:'', equipoId:''}) }}>Cancelar</button>}
                    </div>
                </form>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Imagen</th>
                            <th>Nombre</th>
                            <th>Edad</th>
                            <th>Posición</th>
                            <th>Nacionalidad</th>
                            <th>Equipo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jugadores.map(j => (
                            <tr key={j.id}>
                                <td>{j.imagenUrl && <img src={j.imagenUrl} onError={handleImageError} alt={j.nombre} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />}</td>
                                <td style={{ fontWeight: 500 }}>{j.nombre}</td>
                                <td>{j.edad}</td>
                                <td>{j.posicion}</td>
                                <td>
                                    {j.nacionalidad}
                                    <img src={`/images/flags/${j.nacionalidad?.toLowerCase()}.png`} onError={handleImageError} alt={j.nacionalidad} style={{ width: '20px', marginLeft: '8px', verticalAlign: 'middle', borderRadius: '2px' }} />
                                </td>
                                <td>{j.equipo?.nombre}</td>
                                <td>
                                    <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem', marginRight: '8px' }} onClick={() => handleEdit(j)}>Editar</button>
                                    <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => handleDelete(j.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                        {jugadores.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center' }}>No hay jugadores registrados.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Jugadores;
