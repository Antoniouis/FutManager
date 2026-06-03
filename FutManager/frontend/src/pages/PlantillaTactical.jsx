import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  DndContext, 
  useDraggable, 
  useDroppable, 
  MouseSensor, 
  TouchSensor, 
  useSensor, 
  useSensors 
} from '@dnd-kit/core';
import { 
  SortableContext, 
  useSortable, 
  horizontalListSortingStrategy 
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableBenchItem = ({ player }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: `bench-${player.id}`, data: { type: 'bench', player } });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="bench-item">
      <div className="bench-item-photo">{player.posicion.substring(0,2).toUpperCase()}</div>
      <div className="bench-item-name">{player.nombre}</div>
      <div className="bench-item-pos">{player.posicion}</div>
    </div>
  );
};

const DraggablePitchItem = ({ player }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: `pitch-${player.id}`, data: { type: 'pitch', player } });
  const style = {
    position: 'absolute',
    top: `${player.posicionY}%`,
    left: `${player.posicionX}%`,
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    zIndex: transform ? 999 : 10,
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="player-marker">
      <div className="player-shirt" style={{ backgroundColor: '#fff', color: '#000' }}>
        {player.dorsal}
      </div>
      <div className="player-name">{player.nombre}</div>
    </div>
  );
};

const DroppablePitch = ({ children }) => {
  const { setNodeRef } = useDroppable({ id: 'pitch-area' });
  return <div ref={setNodeRef} className="droppable-pitch">{children}</div>;
};

const DroppableBench = ({ children, suplentesIds }) => {
  const { setNodeRef } = useDroppable({ id: 'bench-area' });
  return (
    <div ref={setNodeRef} className="bench-list">
      <SortableContext items={suplentesIds} strategy={horizontalListSortingStrategy}>
        {children}
      </SortableContext>
    </div>
  );
};

const PlantillaTactical = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [equipo, setEquipo] = useState(null);
    const [jugadores, setJugadores] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        try {
            const resEq = await api.get(`/equipos/${id}`);
            const resJug = await api.get(`/jugadores/equipo/${id}`);
            setEquipo(resEq.data);
            
            const jugadoresInicializados = resJug.data.map(j => {
                if (j.titular === null || j.titular === undefined) {
                    return {
                        ...j, titular: false, posicionX: 50.0, posicionY: 90.0, dorsal: j.dorsal || 0, ordenBanquillo: j.ordenBanquillo || 0
                    };
                }
                return j;
            });
            setJugadores(jugadoresInicializados);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => { loadData(); }, [id]);

    const handleSave = async () => {
        try {
            await api.put(`/jugadores/batch`, jugadores);
            alert('Alineación guardada correctamente');
        } catch (err) {
            console.error(err);
            alert('Error al guardar');
        }
    };

    const sensors = useSensors(
      useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
      useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } })
    );

    const handleDragEnd = (event) => {
      const { active, over } = event;
      if (!over) return;

      const activeId = String(active.id);
      const overId = String(over.id);
      const isPitchDrop = overId === 'pitch-area';
      const isBenchDrop = overId === 'bench-area' || overId.startsWith('bench-');
      
      const activeData = active.data.current?.player;
      if (!activeData) return;

      setJugadores((prev) => {
          let newArr = [...prev];
          const index = newArr.findIndex(j => j.id === activeData.id);

          if (isPitchDrop) {
              if (activeId.startsWith('pitch-')) {
                  // Mover en el campo: calcular nuevo X,Y
                  // dnd-kit transform object has the delta in pixels
                  // To convert to percentage roughly, we can estimate bounding box size
                  const pitchRect = document.querySelector('.pitch-container').getBoundingClientRect();
                  const deltaX = (event.delta.x / pitchRect.width) * 100;
                  const deltaY = (event.delta.y / pitchRect.height) * 100;
                  
                  newArr[index] = {
                      ...newArr[index],
                      posicionX: Math.max(0, Math.min(100, newArr[index].posicionX + deltaX)),
                      posicionY: Math.max(0, Math.min(100, newArr[index].posicionY + deltaY))
                  };
              } else {
                  // Mover del banquillo al campo (al centro por defecto, o a la posición del drop)
                  newArr[index] = { ...newArr[index], titular: true, posicionX: 50.0, posicionY: 50.0 };
              }
          } else if (isBenchDrop) {
              if (activeId.startsWith('pitch-')) {
                  // Del campo al banquillo
                  newArr[index] = { ...newArr[index], titular: false };
              } else {
                  // Reordenar banquillo
                  const overData = over.data.current?.player;
                  if (overData && activeData.id !== overData.id) {
                      const activeIndex = newArr.findIndex(j => j.id === activeData.id);
                      const overIndex = newArr.findIndex(j => j.id === overData.id);
                      // Intercambiar ordenBanquillo (simplificado)
                      const tempOrder = newArr[activeIndex].ordenBanquillo;
                      newArr[activeIndex].ordenBanquillo = newArr[overIndex].ordenBanquillo;
                      newArr[overIndex].ordenBanquillo = tempOrder;
                  }
              }
          }
          return newArr;
      });
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '40px' }}>Cargando plantilla...</div>;
    if (!equipo) return <div style={{ textAlign: 'center', marginTop: '40px' }}>Equipo no encontrado</div>;

    const titulares = jugadores.filter(j => j.titular);
    const suplentes = jugadores.filter(j => !j.titular).sort((a,b) => a.ordenBanquillo - b.ordenBanquillo);
    const suplentesIds = suplentes.map(j => `bench-${j.id}`);

    return (
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2>Plantilla: {equipo.nombre}</h2>
                <div>
                    <button className="btn btn-primary" style={{ marginRight: '8px' }} onClick={handleSave}>Guardar Alineación</button>
                    <button className="btn btn-danger" onClick={() => navigate('/equipos')}>Volver</button>
                </div>
            </div>

            <div className="pitch-container" style={{ maxWidth: '600px', position: 'relative' }}>
                <div className="pitch-lines">
                    <div className="pitch-box-top"></div>
                    <div className="pitch-box-bottom"></div>
                </div>
                
                <DroppablePitch>
                    {titulares.map((player) => (
                        <DraggablePitchItem key={player.id} player={player} />
                    ))}
                </DroppablePitch>
            </div>

            <div className="bench-container">
                <div className="bench-header">Banquillo ({suplentes.length})</div>
                <DroppableBench suplentesIds={suplentesIds}>
                    {suplentes.map(player => (
                        <SortableBenchItem key={player.id} player={player} />
                    ))}
                    {suplentes.length === 0 && <div style={{ color: 'var(--text-secondary)', padding: '20px' }}>No hay suplentes</div>}
                </DroppableBench>
            </div>
        </DndContext>
    );
};

export default PlantillaTactical;
