import React, { useState } from "react";
import { getFruitMetadata } from "../utils/fruitHelpers";

const AddFruitForm = ({ addFruit, onClose }) => {
  const [fruitName, setFruitName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const meta = getFruitMetadata(fruitName);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!fruitName.trim()) return;

    try {
      setIsSubmitting(true);
      await addFruit(fruitName.trim());
      setFruitName("");
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const PRESET_FRUITS = ["Apple", "Mango", "Strawberry", "Blueberry", "Avocado", "Kiwi", "Orange", "Watermelon"];

  return (
    <div className="add-fruit-form-container">
      <div className="form-header">
        <div>
          <h3 className="form-title">Add New Fruit</h3>
          <p className="form-subtitle">Register a fruit item into your FastAPI database</p>
        </div>
        {onClose && (
          <button className="btn-close-modal" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        )}
      </div>

      <div className="live-preview-card">
        <span className="live-emoji">{meta.emoji}</span>
        <div className="live-details">
          <span className="live-name">{fruitName || "Type a fruit name..."}</span>
          <span className={`category-tag tag-${meta.tagColor}`}>{meta.category}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="fruit-form">
        <div className="form-group">
          <label htmlFor="fruit-name-input" className="input-label">Fruit Name</label>
          <div className="input-wrapper">
            <input
              id="fruit-name-input"
              type="text"
              className="modern-input"
              value={fruitName}
              onChange={(e) => setFruitName(e.target.value)}
              placeholder="e.g. Alphonso Mango, Dragonfruit, Lemon"
              autoFocus
            />
            {fruitName && (
              <button
                type="button"
                className="input-clear-btn"
                onClick={() => setFruitName("")}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="preset-section">
          <span className="preset-label">Quick Suggestions:</span>
          <div className="preset-pills">
            {PRESET_FRUITS.map((item) => (
              <button
                key={item}
                type="button"
                className="preset-chip"
                onClick={() => setFruitName(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          {onClose && (
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="btn-primary-glow w-full"
            disabled={!fruitName.trim() || isSubmitting}
          >
            {isSubmitting ? (
              <span className="spinner-loader"></span>
            ) : (
              <>
                <span>Save to FastAPI</span>
                <span>✨</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFruitForm;
