import { useState } from 'react'
import Inventory from './components/Inventory'
import MainBeaker from './components/MainBeaker'
import ReactionLog from './components/ReactionLog'
import { CHEMICALS, checkReaction } from './chemicals'
import './App.css'

function App() {
  const [beakerContents, setBeakerContents] = useState([]);
  const [beakerColor, setBeakerColor] = useState('var(--chem-empty)');
  const [logs, setLogs] = useState([]);
  const [effect, setEffect] = useState(null);

  const handleAddChemical = (chemicalId) => {
    const chem = CHEMICALS[chemicalId];
    if (!chem) return;

    setEffect(null);

    const reaction = checkReaction(beakerContents, chemicalId);

    if (reaction) {
      setBeakerContents([...beakerContents, chemicalId]);
      setBeakerColor(reaction.color);
      setLogs([{ id: Date.now(), text: reaction.message, highlight: true }, ...logs]);
      setEffect(reaction.effect);
    } else {
      setBeakerContents([...beakerContents, chemicalId]);
      setBeakerColor(beakerContents.length === 0 ? chem.color : blendColors(beakerColor, chem.color));
      setLogs([{ id: Date.now(), text: `Added ${chem.name} to beaker.`}, ...logs]);
    }
  };

  const handleClear = () => {
    setBeakerContents([]);
    setBeakerColor('var(--chem-empty)');
    setEffect(null);
    setLogs([{ id: Date.now(), text: 'Beaker cleaned.'}, ...logs]);
  };

  const blendColors = (c1, c2) => {
     if(c2 === 'var(--chem-water)') return c1; 
     return c2; 
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Antigravity ChemLab</h1>
        <p>Interactive Chemistry Simulator</p>
      </header>

      <main className="lab-workspace">
        <aside className="sidebar">
          <Inventory onAddChemical={handleAddChemical} />
        </aside>

        <section className="beaker-section">
          <MainBeaker color={beakerColor} effect={effect} volume={beakerContents.length} />
          <button className="btn clear-btn" onClick={handleClear}>Clean Beaker</button>
        </section>

        <aside className="log-sidebar">
           <ReactionLog logs={logs} />
        </aside>
      </main>
    </div>
  )
}

export default App
