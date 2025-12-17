import React from "react";
import ContexAPI from "./ContexAPI";

function Theme() {
  const { user, theme, setTheme } = ContexAPI();

  return (
    <div>
      <h1>{user}</h1>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        style={{
            backgroundColor: theme === "light" ? '#FFF ': '#000',
            color: theme === "light" ? '#000' : '#FFF'
        }}
        
        >Buttom</button>
      <p>Curent Theme: {theme}</p>
    </div>
  );
}

export default Theme;
