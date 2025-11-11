import { useEffect } from 'react';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Portuguese } from 'flatpickr/dist/l10n/pt.js';
import Label from './Label';
import { FaCalendar } from 'react-icons/fa';

import DateOption = flatpickr.Options.DateOption;

type PropsType = {
  id: string;
  mode?: "single" | "multiple" | "range" | "time";
  value?: Date;
  defaultDate?: DateOption;
  onChange?: (selectedDates: Date[]) => void;
  label?: string;
  placeholder?: string;
};

export default function DatePicker({
  id,
  mode = "single",
  value,
  defaultDate,
  onChange,
  label,
  placeholder,
}: PropsType) {
  useEffect(() => {
    const fp = flatpickr(`#${id}`, {
      mode,
      static: true,
      monthSelectorType: "static",
      dateFormat: "d/m/Y",
      locale: Portuguese,
      defaultDate: value || defaultDate,
      onChange: (dates) => {
        if (onChange) onChange(dates);
      },
    }) as flatpickr.Instance; // 👈 força tipagem correta

    // Atualiza quando `value` mudar
    if (value) {
      fp.setDate(value, false);
    }

    return () => {
      fp.destroy();
    };
  }, [id, mode, value, defaultDate, onChange]);

  return (
    <div>
      {label && <Label htmlFor={id}>{label}</Label>}

      <div className="relative">
        <input
          id={id}
          placeholder={placeholder}
          readOnly
          className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs 
                     placeholder:text-gray-400 focus:outline-hidden focus:ring-3  
                     dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30  
                     bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 
                     focus:ring-brand-500/20 dark:border-gray-700 dark:focus:border-brand-800"
        />

        <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
          <FaCalendar className="size-6" />
        </span>
      </div>
    </div>
  );
}
