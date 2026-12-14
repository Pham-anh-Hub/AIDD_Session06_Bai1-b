export const toDisplay = (iso) => (iso ? iso.split('-').reverse().join('/') : '');

export const toIso = (display) => {
  const match = display.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(`${year}-${month}-${day}T00:00:00`);
  const valid = date.getFullYear() === Number(year) && date.getMonth() + 1 === Number(month) && date.getDate() === Number(day);
  return valid ? `${year}-${month}-${day}` : null;
};
