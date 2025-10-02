import React from "react";
import "../styles/AtomLoader.css"; // import styles

const AtomLoader = ({ color = "#3133cc", size = "medium", text = "", textColor = "#ffffff" }) => {
  // convert size keyword to pixels
  const sizeMap = {
    small: 30,
    medium: 50,
    large: 70,
  };
  const circleSize = typeof size === "number" ? size : sizeMap[size] || 50;

  return (
    <div className="atom-loader-container">
      <div
        className="atom-loader"
        style={{
          width: circleSize,
          height: circleSize,
          borderColor: color,
        }}
      >
        <span style={{ background: color }}></span>
        <span style={{ background: color }}></span>
        <span style={{ background: color }}></span>
      </div>
      {text && <p style={{ color: textColor, marginTop: "10px" }}>{text}</p>}
    </div>
  );
};

export default AtomLoader;
