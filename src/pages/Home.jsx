import React from "react";

export default function Home() {
  return (
    <div className="home">
      <h1>Responsive React Page</h1>

      <div className="cards">
        <div className="card">
          <h2>Card 1</h2>
          <p>This is a responsive card.</p>
        </div>

        <div className="card">
          <h2>Card 2</h2>
          <p>Resize your screen to test responsiveness.</p>
        </div>

        <div className="card">
          <h2>Card 3</h2>
          <p>Looks great on mobile!</p>
        </div>
      </div>
    </div>
  );
}
