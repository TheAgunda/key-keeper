import React from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggleButton: React.FC<{ value: string, onClick?: React.MouseEventHandler<HTMLButtonElement> }> = ({ value, onClick }) => {
    return (
        <button type="button" className="theme-toggle-button" onClick={onClick}>
            {
                value === "dark" ?
                    <Sun className="block stroke-current" />
                    :
                    <Moon className="block stroke-current" />
            }
            <span className="sr-only">Icon description</span>
        </button>
    )
}

export default ThemeToggleButton;