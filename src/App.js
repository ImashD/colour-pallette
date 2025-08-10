import React, { useState } from "react";
import "./App.css";

function App() {
  const [colors, setColors] = useState(generateColors());

  function generateColors() {
    let arr = [];
    for (let i = 0; i < 6; i++) {
      arr.push(randomColor());
    }
    return arr;
  }

  function randomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  function handleGenerate() {
    setColors(generateColors());
  }

  function copyToClipboard(color) {
    navigator.clipboard.writeText(color);
    alert(`Copied ${color} to clipboard!`);
  }

  return (
    <div className="App">
      <h1>🎨 Color Palette Generator</h1>
      <div className="palette">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-box"
            style={{ backgroundColor: color }}
            onClick={() => copyToClipboard(color)}
          >
            <span>{color}</span>
          </div>
        ))}
      </div>
      <button onClick={handleGenerate}>Generate New Palette</button>
    </div>
  );
}

export default App;
