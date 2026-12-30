/**
 * First scheduled draw after `lastDrawISO`, never earlier than today. All these
 * games draw at night in New York, so "today" is New York's date and today's
 * own draw still counts as upcoming. Counting from tomorrow instead showed
 * daily games one draw late.
 */
export function nextDrawDateISO(drawDaysOfWeek, lastDrawISO, now = new Date()) {
  const todayISO = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now);
  const d = new Date(`${lastDrawISO}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  const today = new Date(`${todayISO}T00:00:00Z`);
  if (d < today) d.setTime(today.getTime());
  for (let i = 0; i < 7; i++) {
    if (drawDaysOfWeek.includes(d.getUTCDay())) return d.toISOString().slice(0, 10);
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return null;
}
