import "./Button.css";
import type { ButtonProps } from "./Button.type";

const Button = ({ onClick }: ButtonProps) => {
  return (
    <button className="done-button" onClick={onClick}>
      Done
    </button>
  );
};

export default Button;
