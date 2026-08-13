import React from "react";
import { getFruitMetadata } from "../utils/fruitHelpers";

const FruitTable = ({ fruits }) => {
  return (
    <div className="table-responsive-container">
      <table className="modern-data-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Calories (100g)</th>
            <th>Freshness</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {fruits.map((fruit, idx) => {
            const meta = getFruitMetadata(fruit.name);
            return (
              <tr key={idx} className="table-row">
                <td className="cell-item">
                  <span className="table-emoji">{meta.emoji}</span>
                  <span className="table-item-name">{fruit.name}</span>
                </td>
                <td>
                  <span className={`category-tag tag-${meta.tagColor}`}>
                    {meta.category}
                  </span>
                </td>
                <td>
                  <span className="table-calories">{meta.calories} kcal</span>
                </td>
                <td>
                  <div className="mini-progress-bar">
                    <div className="mini-progress-fill" style={{ width: "95%" }}></div>
                  </div>
                </td>
                <td>
                  <span className="status-badge-active">In Stock</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default FruitTable;
