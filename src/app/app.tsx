import React from "react";
import { useTheme } from "./context/ThemeContext";
import KeyKeeper from "./components/KeyKeeper";
import ThemeToggleButton from "./components/theme-toggle-button";
import { Toaster } from "react-hot-toast";
const App = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <React.StrictMode>
      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          style: {
            fontSize: "14px",
            fontWeight: 400,
          },
        }}
      />
      <div className="relative min-h-screen ">
        <div className="absolute bottom-10 right-20">
          <ThemeToggleButton value={theme} onClick={toggleTheme} />
        </div>
        <KeyKeeper />
      </div>
    </React.StrictMode>
  );
}
export default App;