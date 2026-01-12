export interface CheckboxProps {
    label?: string;
    checked: boolean;
    onChange: () => void;
    className?: string;
    disabled?: boolean;
    indeterminate?: boolean;
}
