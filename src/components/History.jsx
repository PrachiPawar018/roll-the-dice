import React from 'react';
import './History.css';

const History = ({ rolls }) => {
  return (
    <div className="history-container">
      <h3>Recent Rolls</h3>
      <div className="rolls-list">
        {rolls.length === 0 ? (
          <p className="no-rolls">No rolls yet</p>
        ) : (
          rolls.map((roll, index) => (
            <div key={index} className="roll-item">
              <span className="roll-number">{roll}</span>
              <span className="roll-time">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
