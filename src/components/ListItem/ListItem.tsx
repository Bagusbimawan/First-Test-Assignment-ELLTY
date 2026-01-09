import type { ListItemProps } from "./ListItem.type";
import "./ListItem.css";

const ListItem = ({
  label,
  checked,
  onToggle,
}: ListItemProps) => {
  return (
    <div className="list-item" onClick={onToggle}>
      <span>{label}</span>
      <div className={`checkbox ${checked ? "checked" : ""}`}>
        {checked && "✓"}
      </div>
    </div>
  );
};

export default ListItem;