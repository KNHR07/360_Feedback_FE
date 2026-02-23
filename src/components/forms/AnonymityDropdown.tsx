import { useState } from 'react';
import type { AnonymityType, SemiAnonymousConfig } from '@/types';

interface AnonymityDropdownProps {
  value: AnonymityType;
  semiConfig?: SemiAnonymousConfig;
  onChange: (type: AnonymityType, semiConfig?: SemiAnonymousConfig) => void;
  disabled?: boolean;
  label?: string;
}

const defaultSemi: SemiAnonymousConfig = {
  anonymousToEmployee: true,
  anonymousToManager: false,
  anonymousToHR: false,
};

export function AnonymityDropdown({
  value,
  semiConfig = defaultSemi,
  onChange,
  disabled = false,
  label = 'Anonymity',
}: AnonymityDropdownProps) {
  const [open, setOpen] = useState(false);
  const [semi, setSemi] = useState<SemiAnonymousConfig>(semiConfig);

  const options: { type: AnonymityType; label: string }[] = [
    { type: 'FULLY_ANONYMOUS', label: 'Fully Anonymous' },
    { type: 'SEMI_ANONYMOUS', label: 'Semi Anonymous (configurable)' },
    { type: 'TRANSPARENT', label: 'Transparent (no anonymity)' },
  ];

  const handleSelect = (type: AnonymityType) => {
    if (type === 'SEMI_ANONYMOUS') {
      onChange(type, semi);
    } else {
      onChange(type);
    }
    setOpen(false);
  };

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-1">{label}</label>
      )}
      <button
        type="button"
        onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-left text-sm text-white hover:border-slate-500 disabled:opacity-50"
      >
        <span>
          {value === 'FULLY_ANONYMOUS' && 'Fully Anonymous'}
          {value === 'SEMI_ANONYMOUS' && 'Semi Anonymous'}
          {value === 'TRANSPARENT' && 'Transparent'}
        </span>
        <span className="text-slate-400">▾</span>
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-10"
            aria-hidden
            onClick={() => setOpen(false)}
          />
          <div className="absolute z-20 mt-1 w-full rounded-lg bg-slate-800 border border-slate-600 shadow-xl overflow-hidden">
            {options.map((opt) => (
              <div key={opt.type} className="border-b border-slate-700 last:border-0">
                <button
                  type="button"
                  onClick={() => handleSelect(opt.type)}
                  className={`w-full px-3 py-2.5 text-left text-sm hover:bg-slate-700 ${
                    value === opt.type ? 'bg-indigo-900/50 text-indigo-200' : 'text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
                {opt.type === 'SEMI_ANONYMOUS' && value === 'SEMI_ANONYMOUS' && (
                  <div className="px-3 pb-3 pt-1 bg-slate-800/80 space-y-2">
                    <p className="text-xs text-slate-400 mb-2">Configurable toggles:</p>
                    {[
                      { key: 'anonymousToEmployee' as const, label: 'Anonymous to Employee' },
                      { key: 'anonymousToManager' as const, label: 'Anonymous to Manager' },
                      { key: 'anonymousToHR' as const, label: 'Anonymous to HR' },
                    ].map(({ key, label: l }) => (
                      <label key={key} className="flex items-center gap-2 text-sm text-slate-300">
                        <input
                          type="checkbox"
                          checked={semi[key]}
                          onChange={(e) => {
                            const next = { ...semi, [key]: e.target.checked };
                            setSemi(next);
                            onChange('SEMI_ANONYMOUS', next);
                          }}
                          className="rounded border-slate-600 bg-slate-700 text-indigo-500"
                        />
                        {l}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
