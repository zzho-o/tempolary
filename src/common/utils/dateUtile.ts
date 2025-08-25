import { formatDate } from "date-fns";

// 2025-07-18T10:00:00.000Z => 2025.07.18
export const formatDateTimeToDate = (date?: string | Date) => {
  if (!date) return "";
  try {
    return date.toString().split("T")[0].replace(/-/g, ".");
  } catch (error) {
    console.error(error);
    return "";
  }
};

export const formatDateToDateFormat = (date?: string | Date) => {
  if (!date) return "";
  try {
    return formatDate(new Date(date), "yyyy.MM.dd");
  } catch (error) {
    console.error(error);
    return "";
  }
};

export const formatDateToTimeFormat = (date?: string | Date) => {
  if (!date) return formatDate(new Date(), "HH:mm");
  try {
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) {
      return formatDate(new Date(), "HH:mm");
    }
    return formatDate(dateObj, "HH:mm");
  } catch (error) {
    console.error(error);
    return formatDate(new Date(), "HH:mm");
  }
};

// 2025-07-18T10:00:00.000Z => 2025.06.17 4:40 PM
export const formatDateTimeToDateAndTime = (date?: string) => {
  if (!date) return "";
  try {
    const hours = parseInt(date.split("T")[1].split(":")[0]);
    const minutes = date.split("T")[1].split(":")[1];
    const ampm = hours >= 12 ? "PM" : "AM";
    const hours12 = hours % 12 || 12;
    return date.split("T")[0].replace(/-/g, ".") + " " + hours12 + ":" + minutes + " " + ampm;
  } catch (error) {
    console.error(error);
    return "";
  }
};

// 10:00:00 => 10:00 AM
export const formatTimeToTimeFormat = (time?: string) => {
  if (!time) return "";
  try {
    const hours = parseInt(time.split(":")[0]);
    const minutes = time.split(":")[1];
    const ampm = hours >= 12 ? "PM" : "AM";
    const hours12 = hours % 12 || 12;
    return hours12 + ":" + minutes + " " + ampm;
  } catch (error) {
    console.error(error);
    return "";
  }
};

// yyyy.mm.dd H:MM (PM/AM) 형식으로 포맷팅
export const formatDateTimeToCustomFormat = (date?: string | Date) => {
  if (!date) return "";
  try {
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) {
      return "";
    }

    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");
    const hours = dateObj.getHours();
    const minutes = String(dateObj.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const hours12 = hours % 12 || 12;

    return `${year}.${month}.${day}  ${hours12}:${minutes} ${ampm}`;
  } catch (error) {
    console.error(error);
    return "";
  }
};
