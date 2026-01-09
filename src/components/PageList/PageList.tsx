import { useState, useEffect } from "react";
import Button from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import "./PageList.css";

interface Page {
    id: string;
    name: string;
    checked: boolean;
}

const INITIAL_PAGES: Page[] = [
    { id: "1", name: "Page 1", checked: false },
    { id: "2", name: "Page 2", checked: false },
    { id: "3", name: "Page 3", checked: false },
    { id: "4", name: "Page 4", checked: false },
];

const PageList = () => {
    const [pages, setPages] = useState<Page[]>(INITIAL_PAGES);
    const [allChecked, setAllChecked] = useState(false);

    useEffect(() => {
        // Check if all pages are checked to update "All pages" state
        const all = pages.every((page) => page.checked);
        setAllChecked(all);
    }, [pages]);

    const handleAllChange = () => {
        const newCheckedState = !allChecked;
        setAllChecked(newCheckedState);
        setPages(pages.map((page) => ({ ...page, checked: newCheckedState })));
    };

    const handlePageChange = (id: string) => {
        setPages(
            pages.map((page) =>
                page.id === id ? { ...page, checked: !page.checked } : page
            )
        );
    };

    const handleDone = () => {
        console.log("Selected pages:", pages.filter((p) => p.checked));
        alert("Done! Check console for selected pages.");
    };

    return (
        <div className="page-list-container">
            <div className="page-list-item all-pages-item">
                <span className="label-text">All pages</span>
                <Checkbox
                    checked={allChecked}
                    onChange={handleAllChange}
                    className="custom-checkbox"
                />
            </div>

            <div className="divider" />

            <div className="page-list-scroll">
                {pages.map((page) => (
                    <div key={page.id} className="page-list-item">
                        <span className="label-text">{page.name}</span>
                        <Checkbox
                            checked={page.checked}
                            onChange={() => handlePageChange(page.id)}
                            className="custom-checkbox"
                        />
                    </div>
                ))}
            </div>

            <div className="divider" />

            <div className="button-container">
                <Button onClick={handleDone} />
            </div>
        </div>
    );
};

export default PageList;
