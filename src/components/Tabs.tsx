import React from 'react';

export interface TabsProps {
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
}

/** Two-way segmented choice (Figma "Tab": Direct debit / Debit card). */
export function Tabs({ options, value, defaultValue, onChange, label }: TabsProps) {
  const [inner, setInner] = React.useState(defaultValue || options[0]);
  const cur = value !== undefined ? value : inner;
  return (
    <div className="asp-tabs" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" role="tab" aria-selected={o === cur} className={'asp-tab button' + (o === cur ? ' is-on' : '')}
          onClick={() => { setInner(o); if (onChange) onChange(o); }}>{o}</button>
      ))}
    </div>
  );
}
