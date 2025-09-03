import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ id, ...props }, ref) => {
  return (
    <input
      id={id}
      ref={ref}
      className="w-full px-4 py-2 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-gray-200 dark:placeholder-gray-400"
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;