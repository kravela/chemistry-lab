import { CHEMICALS } from '../chemicals';
import './Inventory.css';

export default function Inventory({ onAddChemical }) {
  return (
    <div className="inventory glass">
      <h2>Chemicals</h2>
      <div className="chemical-list">
        {Object.values(CHEMICALS).map(chem => (
          <button 
            key={chem.id} 
            className="chem-item"
            onClick={() => onAddChemical(chem.id)}
          >
            <div className="chem-color-indicator" style={{ backgroundColor: chem.color }}></div>
            <span className="chem-name">{chem.name}</span>
            <span className="add-icon">+</span>
          </button>
        ))}
      </div>
    </div>
  );
}
