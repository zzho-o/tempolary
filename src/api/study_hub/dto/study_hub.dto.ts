export interface StudyHubResDto {
  id: number;
  courseName: string;
  courseCode: string;
  professorName: string;
  courseHomeUrl: string;
  projectUrl: string;
  slackUrl: string;
}

export interface StudyHubMetaDto {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  itemCount: number;
}

export interface StudyHubPaginationResDto {
  items: StudyHubResDto[];
  meta: StudyHubMetaDto;
}