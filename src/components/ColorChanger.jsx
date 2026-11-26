import { useState } from "react";

function ColorChanger() {
    const [backgroundColor, setBackgroundColor] = useState("white")
    const [colorCode, setColorCode] = useState("#fff")
    const handleColorChange =()=>{
        let randomColor = `#${Math.floor((Math.random()* 16212777)).toString(16)}`
        setBackgroundColor(randomColor)
        setColorCode(randomColor)
    }
  return (
    <div
      className= "colorchanger"
      style={{
        backgroundColor: backgroundColor,
        // padding: "12px",
        border: "2px solid black",
        width: "250px",
        height: "250px",
        // margin: "0px auto",
        textAlign: "center",
        color: "#000",
      }}
    >
      <p>{colorCode}</p>
      <button onClick={handleColorChange}>Change Color</button>
    </div>
  );
};

export default ColorChanger;
