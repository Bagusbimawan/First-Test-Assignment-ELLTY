import "./Button.css";
import type { ButtonProps } from "./Button.type";

const Button = ({ onClick, disabled = false }: ButtonProps) => {
  return (
    <button
      className={`done-button ${disabled ? 'disabled' : ''}`}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
    >
      Done
    </button>
  );
};

export default Button;
