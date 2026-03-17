import { useState } from "react";
import { NavLink } from "react-router-dom";
import AlertBox from "./AlertBox";

let timer;

function Navbar() {
  const [theme, setTheme] = useState("");
  const [isAlertShowing, setIsAlertShowing] = useState(false);
  const themes = ["", "dark", "cyber", "sunset"];

  const handleThemeBtnClick = (e) => {
    const selectedTheme = e.target.dataset.theme;
    setTheme(selectedTheme);
    setIsAlertShowing(true);
    clearTimeout(timer);
    timer = setTimeout(() => {
      setIsAlertShowing(false);
    }, 1500);
  };

  document.documentElement.setAttribute("class", `${theme}-theme`);
  return (
    <div className="navbar">
      <nav className="nav-links">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
        <NavLink className="nav-link" to="/about">
          About
        </NavLink>
      </nav>
      {themes.map((theme, idx) => (
        <button
          className={`theme-btn ${theme || "default"}-theme`}
          data-theme={theme}
          onClick={handleThemeBtnClick}
          key={idx}
        ></button>
      ))}
      <AlertBox status={isAlertShowing ? "showing" : ""}>
        <p>
          <strong>ThemeChanged!</strong> Theme succesfully changed to{" "}
          <em>{theme ? theme : "default"}</em>
        </p>
      </AlertBox>
    </div>
  );
}

export default Navbar;
