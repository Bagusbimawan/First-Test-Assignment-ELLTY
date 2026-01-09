import { PAGES } from "../../constants/page";
import { useState } from "react";
import ListItem from "../ListItem/ListItem";
import Button from "../Button/Button";
import type { Page } from "./Modal.type";

const Modal = () => {
  const [selectedPages, setSelectedPages] = useState<Page[]>([]);

  const togglePage = (page: Page): void => {
    setSelectedPages((prev) =>
      prev.includes(page)
        ? prev.filter((p) => p !== page)
        : [...prev, page]
    );
  };

  const handleSubmit = (): void => {
    console.log("Selected pages:", selectedPages);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        {PAGES.map((page) => (
          <ListItem
            key={page}
            label={page}
            checked={selectedPages.includes(page)}
            onToggle={() => togglePage(page)}
          />
        ))}
      </div>
      <div className="modal-button-container">
        <Button onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default Modal;