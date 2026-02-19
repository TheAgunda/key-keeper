import React from "react";
import { useTheme } from "./context/ThemeContext";
const App = () => {
  const { toggleTheme } = useTheme();
  return (
    <React.StrictMode>
      <button onClick={toggleTheme}>Change Theme</button>
      <h1 className="bg-red-100">💖 Hello World!</h1>
      <p>Welcome to your Electron application.</p>
    </React.StrictMode>
  );
}
export default App;