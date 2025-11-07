import { SelectHTMLAttributes, forwardRef } from 'react';

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label: string; required?: boolean };

export const Select = forwardRef<HTMLSelectElement, Props>(function SelectField({ label, required, children, ...props }, ref) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-gold-600">*</span>}
      </span>
      <select
        ref={ref}
        {...props}
        className={`mt-1 w-full rounded-xl border border-gold-100 bg-white/60 px-4 py-2 outline-none focus:ring-2 focus:ring-gold-400 ${props.className ?? ''}`}
      >
        {children}
      </select>
    </label>
  );
});
