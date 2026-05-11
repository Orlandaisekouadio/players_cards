import React from "react";

import PlayersList from "./components/PlayersList";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #0f172a, #1e293b)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "white",
          paddingTop: "30px",
          fontSize: "3rem",
          fontWeight: "bold",
        }}
      >
        FIFA Player Cards
      </h1>

      <PlayersList />
    </div>
  );
}

export default App;
