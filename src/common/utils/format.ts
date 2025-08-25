export const formatPhoneNumber = (phone: string | undefined) => {
  if (!phone) return "";
  return phone.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
};

export const formatNumber = (number: number | undefined) => {
  if (!number) return "0";
  return number.toLocaleString();
};