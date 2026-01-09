import './Checkbox.css';
import type { CheckboxProps } from './Checkbox.type';

export const Checkbox = ({ label, checked, onChange, className = '' }: CheckboxProps) => {
    return (
        <div className={`checkbox-container ${className}`} onClick={onChange}>
            <div className={`checkbox-custom ${checked ? 'checked' : ''}`}>
                <svg
                    className="checkbox-icon"
                    viewBox="0 0 14 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M1 5L4.5 8.5L12.5 1"
                        stroke="white"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            {label && <span className="checkbox-label">{label}</span>}
        </div>
    );
};
