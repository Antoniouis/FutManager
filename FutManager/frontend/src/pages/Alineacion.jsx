import { useState } from 'react';

const sampleTeams = [
  {
    id: 1,
    team: "Real Madrid",
    formation: "4-3-3",
    color: "#fff",
    textColor: "#000",
    players: [
      { name: "Courtois", position: "GK", x: 50, y: 90, number: 1, pace: 70, shoot: 50, pass: 75, dribble: 60, def: 20, phy: 80 },
      { name: "Carvajal", position: "RB", x: 20, y: 75, number: 2, pace: 82, shoot: 54, pass: 78, dribble: 80, def: 81, phy: 80 },
      { name: "Militao", position: "CB", x: 40, y: 75, number: 3, pace: 85, shoot: 50, pass: 70, dribble: 72, def: 85, phy: 82 },
      { name: "Rudiger", position: "CB", x: 60, y: 75, number: 22, pace: 82, shoot: 40, pass: 68, dribble: 65, def: 86, phy: 86 },
      { name: "Mendy", position: "LB", x: 80, y: 75, number: 23, pace: 88, shoot: 50, pass: 75, dribble: 78, def: 81, phy: 84 },
      { name: "Tchouameni", position: "CDM", x: 50, y: 55, number: 18, pace: 73, shoot: 70, pass: 81, dribble: 78, def: 82, phy: 85 },
      { name: "Valverde", position: "CM", x: 30, y: 45, number: 15, pace: 88, shoot: 81, pass: 84, dribble: 83, def: 80, phy: 82 },
      { name: "Bellingham", position: "CM", x: 70, y: 45, number: 5, pace: 82, shoot: 84, pass: 85, dribble: 88, def: 78, phy: 82 },
      { name: "Rodrygo", position: "RW", x: 20, y: 25, number: 11, pace: 88, shoot: 82, pass: 79, dribble: 89, def: 35, phy: 65 },
      { name: "Vinicius Jr", position: "LW", x: 80, y: 25, number: 7, pace: 95, shoot: 82, pass: 81, dribble: 90, def: 29, phy: 68 },
      { name: "Mbappe", position: "ST", x: 50, y: 15, number: 9, pace: 97, shoot: 90, pass: 80, dribble: 92, def: 36, phy: 78 }
    ]
  },
  {
    id: 2,
    team: "FC Barcelona",
    formation: "4-3-3",
    color: "#A50044",
    textColor: "#FDB913",
    players: [
      { name: "Ter Stegen", position: "GK", x: 50, y: 90, number: 1, pace: 70, shoot: 50, pass: 85, dribble: 60, def: 20, phy: 75 },
      { name: "Kounde", position: "RB", x: 20, y: 75, number: 23, pace: 84, shoot: 45, pass: 76, dribble: 78, def: 84, phy: 78 },
      { name: "Araujo", position: "CB", x: 40, y: 75, number: 4, pace: 80, shoot: 40, pass: 65, dribble: 60, def: 86, phy: 88 },
      { name: "Cubarsi", position: "CB", x: 60, y: 75, number: 33, pace: 70, shoot: 35, pass: 75, dribble: 68, def: 78, phy: 72 },
      { name: "Cancelo", position: "LB", x: 80, y: 75, number: 2, pace: 85, shoot: 70, pass: 84, dribble: 86, def: 80, phy: 72 },
      { name: "Christensen", position: "CDM", x: 50, y: 55, number: 15, pace: 68, shoot: 45, pass: 78, dribble: 70, def: 84, phy: 76 },
      { name: "De Jong", position: "CM", x: 30, y: 45, number: 21, pace: 79, shoot: 68, pass: 86, dribble: 88, def: 76, phy: 76 },
      { name: "Pedri", position: "CM", x: 70, y: 45, number: 8, pace: 76, shoot: 72, pass: 88, dribble: 88, def: 65, phy: 64 },
      { name: "Yamal", position: "RW", x: 20, y: 25, number: 27, pace: 84, shoot: 75, pass: 80, dribble: 86, def: 35, phy: 58 },
      { name: "Raphinha", position: "LW", x: 80, y: 25, number: 11, pace: 90, shoot: 81, pass: 78, dribble: 85, def: 45, phy: 70 },
      { name: "Lewandowski", position: "ST", x: 50, y: 15, number: 9, pace: 75, shoot: 91, pass: 79, dribble: 86, def: 44, phy: 84 }
    ]
  },
  {
    id: 3,
    team: "Manchester City",
    formation: "4-2-3-1",
    color: "#6CABDD",
    textColor: "#fff",
    players: [
      { name: "Ederson", position: "GK", x: 50, y: 90, number: 31, pace: 75, shoot: 50, pass: 90, dribble: 65, def: 20, phy: 75 },
      { name: "Walker", position: "RB", x: 20, y: 75, number: 2, pace: 90, shoot: 55, pass: 75, dribble: 78, def: 82, phy: 82 },
      { name: "Dias", position: "CB", x: 40, y: 75, number: 3, pace: 65, shoot: 35, pass: 68, dribble: 60, def: 88, phy: 88 },
      { name: "Akanji", position: "CB", x: 60, y: 75, number: 25, pace: 80, shoot: 40, pass: 72, dribble: 70, def: 83, phy: 80 },
      { name: "Gvardiol", position: "LB", x: 80, y: 75, number: 24, pace: 78, shoot: 55, pass: 78, dribble: 76, def: 82, phy: 82 },
      { name: "Rodri", position: "CDM", x: 40, y: 55, number: 16, pace: 62, shoot: 80, pass: 86, dribble: 79, def: 85, phy: 84 },
      { name: "Kovacic", position: "CDM", x: 60, y: 55, number: 8, pace: 70, shoot: 65, pass: 85, dribble: 85, def: 72, phy: 70 },
      { name: "Silva", position: "RM", x: 20, y: 35, number: 20, pace: 75, shoot: 78, pass: 86, dribble: 90, def: 60, phy: 60 },
      { name: "Foden", position: "LM", x: 80, y: 35, number: 47, pace: 86, shoot: 84, pass: 82, dribble: 88, def: 55, phy: 60 },
      { name: "De Bruyne", position: "CAM", x: 50, y: 30, number: 17, pace: 72, shoot: 85, pass: 94, dribble: 87, def: 65, phy: 78 },
      { name: "Haaland", position: "ST", x: 50, y: 15, number: 9, pace: 89, shoot: 93, pass: 66, dribble: 80, def: 45, phy: 88 }
    ]
  }
];

const Alineacion = () => {
  const [selectedTeamId, setSelectedTeamId] = useState(sampleTeams[0].id);
  const selectedTeam = sampleTeams.find(t => t.id === Number(selectedTeamId));

  return (
    <div>
      <h2 style={{ marginBottom: '8px', textAlign: 'center' }}>Visualizador de Alineación</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Selecciona un equipo para ver su formación táctica y jugadores.
      </p>

      <div className="team-select-wrapper">
        <select 
          className="team-select" 
          value={selectedTeamId} 
          onChange={(e) => setSelectedTeamId(e.target.value)}
        >
          {sampleTeams.map(team => (
            <option key={team.id} value={team.id}>
              {team.team} ({team.formation})
            </option>
          ))}
        </select>
      </div>

      <div className="pitch-container">
        <div className="pitch-lines">
          <div className="pitch-box-top"></div>
          <div className="pitch-box-bottom"></div>
        </div>
        
        {selectedTeam.players.map((player, index) => (
          <div 
            key={`${selectedTeam.id}-${index}`}
            className="player-marker"
            style={{ top: `${player.y}%`, left: `${player.x}%` }}
            tabIndex={0}
          >
            <div 
              className="player-shirt" 
              style={{ backgroundColor: selectedTeam.color, color: selectedTeam.textColor }}
            >
              {player.number}
            </div>
            <div className="player-name">{player.name}</div>
            
            <div className="player-popup">
              <div className="popup-header">
                <div className="popup-photo">
                  {player.position}
                </div>
                <div className="popup-info">
                  <h4>{player.name}</h4>
                  <span>{player.position} | #{player.number}</span>
                </div>
              </div>
              <div className="popup-stats">
                <div className="stat-item">
                  <span className="stat-label">PAC</span>
                  <span className="stat-value">{player.pace || '--'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">SHO</span>
                  <span className="stat-value">{player.shoot || '--'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">PAS</span>
                  <span className="stat-value">{player.pass || '--'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">DRI</span>
                  <span className="stat-value">{player.dribble || '--'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">DEF</span>
                  <span className="stat-value">{player.def || '--'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">PHY</span>
                  <span className="stat-value">{player.phy || '--'}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alineacion;
