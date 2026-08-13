import React from "react";

const Navbar = ({ fruitCount, onOpenAddModal, isConnected }) => {
  return (
    <header className="navbar-container">
      <div className="navbar-brand">
        <div className="brand-logo-icon">
          <span>🍉</span>
        </div>
        <div className="brand-text">
          <h1 className="brand-title">FruitVault</h1>
          <span className="brand-subtitle">FastAPI & React Catalog</span>
        </div>
      </div>

      <div className="navbar-actions">
        <div className={`status-indicator ${isConnected ? "online" : "connecting"}`}>
          <span className="status-dot"></span>
          <span className="status-text">
            {isConnected ? "FastAPI Connected" : "Connecting..."}
          </span>
        </div>

        <div className="count-pill">
          <span className="count-number">{fruitCount}</span>
          <span className="count-label">Fruits</span>
        </div>

        <button className="btn-primary-glow" onClick={onOpenAddModal}>
          <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Fruit</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
