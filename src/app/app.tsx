import React from "react";
import { useTheme,Theme } from "./context/ThemeContext";
import Demo from "./components/Demo";
import ThemeToggleButton from "./components/theme-toggle-button";
const App = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <React.StrictMode>
      <div className="relative min-h-screen ">
        <div className="absolute bottom-10 right-20">
          <ThemeToggleButton value={theme} onClick={toggleTheme}/>
        </div>
        <Demo />
      </div>
    </React.StrictMode>
  );
}
export default App;