import './App.css';
import React, { useState } from 'react';
import Light from './Light';

function App() {
  const [isBright, setIsBright] = useState(false);

  const toggleLight = () => {
    setIsBright(!isBright);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Light Switch App</h1>
      <h3>The room is {isBright ? "bright" : "dark"}</h3>
      <Light isBright={isBright} onToggle={toggleLight} />
    </div>
  );
}

export default App;
