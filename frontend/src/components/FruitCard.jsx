import React, { useState } from "react";
import { getFruitMetadata } from "../utils/fruitHelpers";

const FruitCard = ({ fruit, index }) => {
  const meta = getFruitMetadata(fruit.name);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="fruit-card" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="fruit-card-header">
        <span className={`category-tag tag-${meta.tagColor}`}>
          {meta.category}
        </span>
        <button
          className={`btn-icon-ghost ${isLiked ? "liked" : ""}`}
          onClick={() => setIsLiked(!isLiked)}
          title="Favorite"
        >
          <svg fill={isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" className="heart-icon">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <div className="fruit-card-avatar">
        <div className="avatar-ambient-glow"></div>
        <span className="fruit-emoji">{meta.emoji}</span>
      </div>

      <div className="fruit-card-body">
        <h3 className="fruit-title">{fruit.name}</h3>
        
        <div className="fruit-metrics">
          <div className="metric-pill">
            <span className="metric-icon">🔥</span>
            <span className="metric-val">{meta.calories} kcal</span>
          </div>
          <div className="metric-pill">
            <span className="metric-icon">✨</span>
            <span className="metric-val">Fresh</span>
          </div>
        </div>

        <div className="freshness-bar-container">
          <div className="freshness-label">
            <span>Quality Score</span>
            <span>98%</span>
          </div>
          <div className="freshness-track">
            <div className="freshness-fill" style={{ width: "98%" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FruitCard;
