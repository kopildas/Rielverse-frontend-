import React from 'react';

interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  defaultChecked?: boolean;
  className?: string;
  disabled?: boolean;
  label?: string;
}

const CustomToggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  defaultChecked = false,
  className = '',
  disabled = false,
  label,
}) => {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);

  // If the user passes a `checked` prop, that overrides our internal state.
  const isChecked = checked !== undefined ? checked : internalChecked;

  const handleToggle = () => {
    if (disabled) return; // prevent changes if disabled

    const newChecked = !isChecked;
    // Update local state only if it's uncontrolled
    if (checked === undefined) {
      setInternalChecked(newChecked);
    }
    
    onChange?.(newChecked);
  };

  return (
    <label
      // Make the entire label clickable
      className={`relative bg-red-00 h-10 justify-center inline-flex items-center cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      aria-label={label}
    >
      {/* Visually hidden checkbox for accessibility */}
      <input
        type="checkbox"
        className="sr-only peer"
        checked={isChecked}
        onChange={handleToggle}
        disabled={disabled}
        aria-label={label}
      />
      {/* Background and the slider "track" */}
      <div
        className={`
          w-10 h-4 
          rounded-full
          transition-colors
          duration-700 ease-in-out
          ${isChecked ? ' toogle_bar_checked_color' : 'toogle_bar_color'}
          peer-focus:outline-none
        `}
      />
      {/* The circular toggle "thumb" */}
      <div
        className={`
          absolute left-0.5
          h-6 w-6 flex items-center justify-center
          rounded-full
          
          transition-transform
          duration-300 ease-in-out

          ${isChecked ? 'translate-x-4 outter_selected_circle' : '-translate-x-1 outter_circle'}
        `}
      >
        <div className={`w-4 h-4 rounded-full  transition-transform  duration-300 ease-in-out ${isChecked ? 'inner_circle_selected ' : ' inner_circle'}`}>

        </div>
      </div>
    </label>
  );
};

export default CustomToggle;
