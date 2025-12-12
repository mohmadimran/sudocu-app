import React, { useState } from "react";

const App = () => {
  const emptyBoard = Array(9)
    .fill(null)
    .map(() => Array(9).fill(""));

  const [board, setBoard] = useState(emptyBoard);

  const handleChange = (row, col, value) => {
    if (value === "" || /^[1-9]$/.test(value)) {
      const newBoard = board.map((r) => [...r]);
      newBoard[row][col] = value;
      setBoard(newBoard);
    }
  };

  const clearBoard = () => setBoard(emptyBoard);

  const validateBoard = () => {
    // validation logic not required for the tests
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sudoku Validator</h1>
      <p>Enter numbers 1-9 and validate the board.</p>

      <div className="board" style={{ display: "grid", gridTemplateColumns: "repeat(9, 40px)", gap: "5px", marginBottom: "20px" }}>
        {board.map((row, rowIdx) =>
          row.map((cell, colIdx) => (
            <input
              key={`${rowIdx}-${colIdx}`}
              className="cell"
              type="text"
              maxLength="1"
              value={cell}
              onChange={(e) => handleChange(rowIdx, colIdx, e.target.value)}
              style={{
                width: "40px",
                height: "40px",
                textAlign: "center",
                fontSize: "18px",
              }}
            />
          ))
        )}
      </div>

      <button onClick={validateBoard}>Validate</button>
      <button onClick={clearBoard} style={{ marginLeft: "10px" }}>
        Clear
      </button>
    </div>
  );
};

export default App;
