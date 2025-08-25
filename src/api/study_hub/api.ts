import { API } from "@/api/api";
import { StudyHubPaginationResDto } from "./dto/study_hub.dto";

const STUDY_HUB_URL = "/courses/study-hub";

export const studyHubApi = {
  getStudyHubs: async (
    limit: number,
    page: number,
  ): Promise<StudyHubPaginationResDto> => {
    const url = `${STUDY_HUB_URL}/student`;
    const res = await API.get<StudyHubPaginationResDto>(url, {
      params: {
        limit,
        page,
      },
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },
};

export const teachingHubApi = {
  getTeachingHubs: async (
    limit: number,
    page: number,
  ): Promise<StudyHubPaginationResDto> => {
    const url = `${STUDY_HUB_URL}/professor`;
    const res = await API.get<StudyHubPaginationResDto>(url, {
      params: {
        limit,
        page,
      },
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },
};