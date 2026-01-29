import React from 'react';

interface FilterTagProps {
  label: string;
  onClose?: () => void;
}

export const FilterTag: React.FC<FilterTagProps> = ({ label, onClose }) => {
  return (
    <div 
      className="inline-flex items-center bg-[#FF3115] rounded-full h-[24px] px-[8px] gap-[10px]"
      style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
    >
      <span className="text-white text-[13px] leading-none font-sans translate-y-[0.5px]">
        {label}
      </span>
      <button 
        onClick={onClose}
        className="flex items-center justify-center w-[6px] h-[6px] focus:outline-none"
        aria-label="remove filter"
      >
        <svg 
          width="6" 
          height="6" 
          viewBox="0 0 6 6" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <path 
            d="M0.5 0.5L5.5 5.5M5.5 0.5L0.5 5.5" 
            stroke="white" 
            strokeWidth="1" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};
