import React from "react";
import { getFruitMetadata } from "../utils/fruitHelpers";

const StatsOverview = ({ fruits }) => {
  const totalCount = fruits.length;

  // Calculate top category
  const categoryCounts = fruits.reduce((acc, f) => {
    const meta = getFruitMetadata(f.name);
    acc[meta.category] = (acc[meta.category] || 0) + 1;
    return acc;
  }, {});

  let topCategory = "N/A";
  let maxCatCount = 0;
  Object.entries(categoryCounts).forEach(([cat, count]) => {
    if (count > maxCatCount) {
      maxCatCount = count;
      topCategory = cat;
    }
  });

  // Calculate average calories
  const totalCalories = fruits.reduce((acc, f) => acc + getFruitMetadata(f.name).calories, 0);
  const avgCalories = totalCount > 0 ? Math.round(totalCalories / totalCount) : 0;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon-wrapper bg-emerald-glow">
          <span className="stat-emoji">📊</span>
        </div>
        <div className="stat-info">
          <span className="stat-label">Total Inventory</span>
          <div className="stat-value-row">
            <span className="stat-number">{totalCount}</span>
            <span className="stat-badge badge-green">Live API</span>
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrapper bg-amber-glow">
          <span className="stat-emoji">🏆</span>
        </div>
        <div className="stat-info">
          <span className="stat-label">Dominant Category</span>
          <div className="stat-value-row">
            <span className="stat-number text-truncate">{topCategory}</span>
            {maxCatCount > 0 && (
              <span className="stat-badge badge-amber">{maxCatCount} items</span>
            )}
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrapper bg-purple-glow">
          <span className="stat-emoji">⚡</span>
        </div>
        <div className="stat-info">
          <span className="stat-label">Avg. Calories</span>
          <div className="stat-value-row">
            <span className="stat-number">{avgCalories}</span>
            <span className="stat-unit">kcal / 100g</span>
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-wrapper bg-rose-glow">
          <span className="stat-emoji">🚀</span>
        </div>
        <div className="stat-info">
          <span className="stat-label">FastAPI Engine</span>
          <div className="stat-value-row">
            <span className="stat-number">Uvicorn</span>
            <span className="stat-badge badge-blue">:8000</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
