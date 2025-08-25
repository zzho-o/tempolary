export const timeFormat = (time: string) => {
  const [hours, minutes] = time.split(":");
  const ampm = Number(hours) >= 12 ? "PM" : "AM";
  const hours12 = Number(hours) % 12 || 12;
  return `${hours12}:${minutes} ${ampm}`;
};

export const dateFormat = (date: string) => {
  const [year, month, day] = date.split("-");
  return `${year}.${month}.${day}`;
};