import { API } from "../api";
import { ApiResponse } from "../dto/common";
import { CalendarResDto, CreateScheduleReqDto } from "./dto/calendar.dto";


const CALENDAR_URL = "/calendar";
export const calendarApi = {
  getCalendar: async (year: number, month: number): Promise<CalendarResDto[]> => {
    const res = await API.get(CALENDAR_URL, {
      params: {
        year,
        month,
      },
    });
    return res.data;
  },

  createSchedule: async (data: CreateScheduleReqDto): Promise<ApiResponse<CalendarResDto>> => {
    const res = await API.post(CALENDAR_URL, data);
    return res;
  },

  updateSchedule: async (id: string, data: CreateScheduleReqDto): Promise<ApiResponse<CalendarResDto>> => {
    const res = await API.patch(`${CALENDAR_URL}/${id}`, data);
    return res; 
  },

  deleteSchedule: async (id: string): Promise<ApiResponse<CalendarResDto>> => {
    const res = await API.delete(`${CALENDAR_URL}/${id}`);
    return res;
  },
};