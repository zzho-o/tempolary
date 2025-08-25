// src/api/meeting_hub/api.ts

import { API } from "../api";
import { PaginationResDto } from "../dto";
import { ApiResponse } from "../dto/common";
import { MeetingHubResmDto, MeetingHubDetailDto, CreateMeetingHubDto, MeetingHubDateFilterType } from "./dto/meeting_hub.dto";

export const MEETING_HUB_URL = "/meeting-hubs";

export const meetingHubAPI = {
  // 미팅 허브 목록 조회
  getMeetingHubList: async (
    limit: number,
    page: number,
    dateFilterType: MeetingHubDateFilterType,
    typeFilterType: "ALL" | "ONLINE" | "OFFLINE",
    sortType?: "TIME" | "DATE",
    sortOrder?: "ASC" | "DESC",
    keyword?: string
  ): Promise<PaginationResDto<MeetingHubResmDto>> => {
    const url = `${MEETING_HUB_URL}`;
    const res = await API.get<PaginationResDto<MeetingHubResmDto>>(url, {
      params: {
        limit,
        page,
        sortType,
        sortOrder,
        dateFilterType,
        typeFilterType,
        keyword: keyword || undefined,
      },
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  createMeetingHub: async (meetingHub: CreateMeetingHubDto): Promise<ApiResponse<MeetingHubResmDto>> => {
    const url = `${MEETING_HUB_URL}`;
    const res = await API.post<MeetingHubResmDto>(url, meetingHub)
      .then((res) => res)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  // (선택) 미팅 허브 상세 조회 (만약 필요한 경우)
  getMeetingHubDetail: async (id: number): Promise<MeetingHubDetailDto> => {
    const url = `${MEETING_HUB_URL}/${id}`;
    const res = await API.get<MeetingHubDetailDto>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  updateMeetingHub: async (id: number, meetingHub: CreateMeetingHubDto): Promise<ApiResponse<MeetingHubResmDto>> => {
    const url = `${MEETING_HUB_URL}/${id}`;
    const res = await API.put<MeetingHubResmDto>(url, meetingHub)
      .then((res) => res)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  deleteMeetingHub: async (id: number): Promise<ApiResponse<MeetingHubResmDto>> => {
    const url = `${MEETING_HUB_URL}/${id}`;
    const res = await API.delete<MeetingHubResmDto>(url)
      .then((res) => res)
      .catch((e) => {
        throw e;
      });
    return res;
  },
};
