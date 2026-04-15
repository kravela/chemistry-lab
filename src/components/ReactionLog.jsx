import './ReactionLog.css';

export default function ReactionLog({ logs }) {
  return (
    <div className="reaction-log glass">
      <h2>Lab Notes</h2>
      <div className="log-list">
        {logs.length === 0 && <p className="empty-log">No reactions yet. Start mixing!</p>}
        {logs.map((log) => (
          <div key={log.id} className={`log-entry ${log.highlight ? 'highlight' : ''}`}>
            <span className="log-time">{new Date(log.id).toLocaleTimeString([], { hour12: false })}</span>
            <p className="log-text">{log.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
