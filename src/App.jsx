import { useState } from "react";
import "./index.css";

function App() {
  const [color, showColor] = useState("");
  const [change, ChangeColor] = useState("");
  
  const colorChange = (e) => {
    ChangeColor(e.target.value);
    showColor(e.target.value);
  };
  return (
    <div className="main">
      <h1 className="heading">Color Previewer</h1>
      <input type="text" onChange={colorChange} className="color-input" />
      <div className="color" style={{ backgroundColor: change }}></div>
      <p className="para">Selected Color: {color}</p>
    </div>
  );
}
export default App;
