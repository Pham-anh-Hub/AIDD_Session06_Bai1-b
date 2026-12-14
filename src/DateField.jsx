import {useEffect, useState} from 'react';
import {toDisplay, toIso} from './dates.js';

// Ô nhập ngày hiển thị dd/mm/yyyy; giá trị truyền ra ngoài giữ dạng YYYY-MM-DD.
export default function DateField({value, onChange}) {
  const [text, setText] = useState(toDisplay(value));

  useEffect(() => {
    if (toIso(text) !== value) setText(toDisplay(value));
  }, [value]);

  const change = (event) => {
    setText(event.target.value);
    const iso = toIso(event.target.value);
    if (iso) onChange(iso);
  };

  return <input type="text" inputMode="numeric" placeholder="dd/mm/yyyy" value={text} onChange={change} />;
}
