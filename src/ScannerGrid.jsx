import React, { useState, useEffect } from 'react';
import './ScannerGrid.css';

const rows = 15;
const cols = 16;
const speed = 150;

const ScannerGrid = () => {
  const [grid, setGrid] = useState([]);
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const [colorOffset, setColorOffset] = useState(0); // For color changes

  // 1. Initialize the grid on component mount
  useEffect(() => {
    const initialGrid = Array(rows).fill(null).map(() => Array(cols).fill(0));
    setGrid(initialGrid);
  }, []);

  // 2. Animate the wave and control its direction
  useEffect(() => {
    if (grid.length === 0) return;

    const interval = setInterval(() => {
      let newPosition = position + direction;

      // Check if the wave hits the boundaries
      if (newPosition >= cols) {
        setDirection(-1); // Reverse direction to left
        newPosition = cols - 1; // Stay at the boundary
        setColorOffset((prevOffset) => (prevOffset + 1) % 3);
      } else if (newPosition < 0) {
        setDirection(1); // Reverse direction to right
        newPosition = 0; // Stay at the boundary
        setColorOffset((prevOffset) => (prevOffset + 1) % 3);
      }

      setPosition(newPosition);
    }, speed);

    return () => clearInterval(interval);
  }, [position, direction, grid]);

  // 3. Update the colors of the grid cells
  useEffect(() => {
    if (grid.length === 0) return;

    const newGrid = grid.map((row, rowIndex) =>
      row.map((cell, colIndex) => {
        // Correct directional distance calculation
        const distance = direction === 1 ? position - colIndex : colIndex - position;

        // Ensure that cells in front of the wave are always dark
        if (distance < 0) {
          return 0;
        }

        if (distance === 0) return 4;
        if (distance === 1) return 3;
        if (distance === 2) return 2;
        if (distance === 3) return 1;
        
        return 0;
      })
    );
    setGrid(newGrid);
  }, [position, direction]); // direction is now a dependency here

  const getColorClass = (value) => {
    if (value === 0) return 'cell-dark';

    const colors = [
      ['cell-green-light', 'cell-green-medium', 'cell-green-bright', 'cell-green-super-bright'],
      ['cell-blue-light', 'cell-blue-medium', 'cell-blue-bright', 'cell-blue-super-bright'],
      ['cell-purple-light', 'cell-purple-medium', 'cell-purple-bright', 'cell-purple-super-bright']
    ];

    return colors[colorOffset][value - 1];
  };

  return (
    <div className="scanner-container">
      <div className="grid">
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((cellValue, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`cell ${getColorClass(cellValue)}`}
              ></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScannerGrid;