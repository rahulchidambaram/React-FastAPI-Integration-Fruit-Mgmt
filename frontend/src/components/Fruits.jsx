import React, { useEffect, useState } from "react";
import api from "../api.js";
import AddFruitForm from "./AddFruitForm";
import FruitCard from "./FruitCard";
import FruitTable from "./FruitTable";
import StatsOverview from "./StatsOverview";
import Navbar from "./Navbar";
import { CATEGORIES, getFruitMetadata } from "../utils/fruitHelpers";

const FruitList = () => {
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'table'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const fetchFruits = async () => {
    try {
      setLoading(true);
      const response = await api.get("/fruits");
      setFruits(response?.data?.fruits || []);
      setIsConnected(true);
    } catch (error) {
      console.error("Error fetching fruits", error);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const addFruit = async (fruitName) => {
    try {
      await api.post("/fruits", { name: fruitName });
      triggerToast(`Added "${fruitName}" to backend inventory! 🍎`);
      fetchFruits(); // Refresh list after adding
    } catch (error) {
      console.error("Error adding fruit", error);
      triggerToast("Error connecting to backend API.");
    }
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  useEffect(() => {
    fetchFruits();
  }, []);

  // Filter fruits by search query and category
  const filteredFruits = fruits.filter((fruit) => {
    const matchesSearch = fruit.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedCategory === "All") return matchesSearch;
    const meta = getFruitMetadata(fruit.name);
    return matchesSearch && meta.category === selectedCategory;
  });

  return (
    <div className="dashboard-layout">
      {/* Top Navbar */}
      <Navbar
        fruitCount={fruits.length}
        onOpenAddModal={() => setIsModalOpen(true)}
        isConnected={isConnected}
      />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="toast-notification">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="main-content">
        {/* Stats Dashboard */}
        <StatsOverview fruits={fruits} />

        {/* Search & Control Toolbar */}
        <div className="toolbar-container">
          <div className="search-bar-wrapper">
            <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search fruit inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery("")}>
                ✕
              </button>
            )}
          </div>

          {/* View Switcher Controls */}
          <div className="view-switch-group">
            <button
              className={`btn-toggle ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grid View"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>Grid</span>
            </button>
            <button
              className={`btn-toggle ${viewMode === "table" ? "active" : ""}`}
              onClick={() => setViewMode("table")}
              title="Table View"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              <span>Table</span>
            </button>
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="category-pills-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Fruits Display Area */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner-large"></div>
            <p>Fetching inventory from FastAPI...</p>
          </div>
        ) : filteredFruits.length > 0 ? (
          viewMode === "grid" ? (
            <div className="fruit-cards-grid">
              {filteredFruits.map((fruit, idx) => (
                <FruitCard key={idx} fruit={fruit} index={idx} />
              ))}
            </div>
          ) : (
            <FruitTable fruits={filteredFruits} />
          )
        ) : (
          <div className="empty-state-card">
            <div className="empty-emoji">🧺</div>
            <h3>No Fruits Found</h3>
            <p>
              {searchQuery || selectedCategory !== "All"
                ? `No fruit items matched "${searchQuery || selectedCategory}".`
                : "Your inventory database is currently empty."}
            </p>
            <button className="btn-primary-glow" onClick={() => setIsModalOpen(true)}>
              + Add First Fruit
            </button>
          </div>
        )}
      </main>

      {/* Modal Dialog for Add Fruit */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <AddFruitForm addFruit={addFruit} onClose={() => setIsModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default FruitList;
