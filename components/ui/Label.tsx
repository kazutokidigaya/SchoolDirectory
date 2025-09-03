
import React from 'react';

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const Label: React.FC<LabelProps> = ({ children, ...props }) => {
  return (
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" {...props}>
      {children}
    </label>
  );
};

export default Label;
