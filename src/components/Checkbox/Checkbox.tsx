import './Checkbox.css';
import type { CheckboxProps } from './Checkbox.type';

export const Checkbox = ({
    label,
    checked,
    onChange,
    className = '',
    disabled = false,
    indeterminate = false
}: CheckboxProps) => {

    const handleClick = () => {
        if (!disabled) {
            onChange();
        }
    };

    return (
        <div
            className={`checkbox-container ${disabled ? 'disabled' : ''} ${className}`}
            onClick={handleClick}
            tabIndex={disabled ? -1 : 0}
            onKeyDown={(e) => {
                if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onChange();
                }
            }}
        >
            <div className={`checkbox-custom ${checked ? 'checked' : ''} ${indeterminate ? 'indeterminate' : ''}`}>
                <div className="checkbox-icon-container">
                    {/* Tick Icon */}
                    <svg
                        className={`checkbox-icon tick ${checked && !indeterminate ? 'visible' : ''}`}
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

                    {/* Indeterminate Icon (Dash) */}
                    <svg
                        className={`checkbox-icon minus ${indeterminate ? 'visible' : ''}`}
                        viewBox="0 0 14 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M2 5L12 5"
                            stroke="white"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>
            {label && <span className="checkbox-label">{label}</span>}
        </div>
    );
};

