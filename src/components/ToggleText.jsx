import { useState } from "react";

function ToggleText() {
  const [show, setShow] = useState(true);
  
  return (
    
    <div className="toggle-text" style={{ border: "2px solid black", width: "250px", height: "250px", paddingTop: "20px", textAlign: "center"}}>
        
      {show && <p>Hello, World!</p>}

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
    </div>

  );
}




export default ToggleText;
