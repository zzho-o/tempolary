// ============================================================================
// REQUEST DTOs (요청 데이터 전송 객체)
// ============================================================================

/**
 * 퍼스널 그룹 생성 요청 DTO
 * 새로운 퍼스널 그룹을 생성할 때 서버로 전송하는 데이터 구조
 */
export type CreatePersonalGroupDto = {
  title: string;
  description: string;
  personalGroupType: "OPEN" | "PRIVATE";
  requiresJoinApproval: boolean;
  hashtags: number[];
  attendances: string[];
};

/**
 * 퍼스널 그룹 가입 신청 요청 DTO
 * 퍼스널 그룹에 가입 신청할 때 서버로 전송하는 데이터 구조
 */
export type JoinPersonalGroupDto = {
  personalGroupId: number;
};

/**
 * 퍼스널 그룹 공지사항 생성 요청 DTO
 * 새로운 공지사항을 생성할 때 서버로 전송하는 데이터 구조
 */
export type CreatePersonalGroupNoticeDto = {
  title: string;
  content: string;
  allowComment: boolean;
  pinned: boolean;
  fileKeys: string[];
};

/**
 * 퍼스널 그룹 공지사항 댓글 생성 요청 DTO
 * 새로운 댓글을 생성할 때 서버로 전송하는 데이터 구조
 */
export type CreatePersonalGroupNoticeCommentDto = {
  content: string;
  anonymous: boolean;
  isSecret: boolean;
};

// ============================================================================
// RESPONSE DTOs (응답 데이터 수신 객체)
// ============================================================================

/**
 * 퍼스널 그룹 공지사항 댓글 응답 DTO
 * 공지사항에 달린 댓글을 조회할 때 서버에서 받는 데이터 구조
 */

export type PersonalGroupNoticeCommentDto = {
  id: number;
  content: string;
  writerName: string;
  createdAt: string;
  isSecret: boolean;
  anonymous: boolean;
  childComments: PersonalGroupNoticeCommentDto[];
};

/**
 * 퍼스널 그룹 수정 응답 DTO
 * 퍼스널 그룹 수정 시 서버에서 받는 데이터 구조
 */
export type EditPersonalGroupResponseDto = {
  success: boolean;
  data: number;
};

/**
 * 퍼스널 그룹 공지사항 댓글 생성 응답 DTO
 * 댓글 생성 시 서버에서 받는 데이터 구조
 */
export type CreatePersonalGroupNoticeCommentResponseDto = {
  success: boolean;
  data: {
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    version: number;
    id: number;
    content: string;
    anonymous: boolean;
    isSecret: boolean;
    writerId: string;
    writerName: string;
    relationshipObjectSeparateCd: string;
    relationshipObjectDistinguishNo: number;
    parentComment: PersonalGroupNoticeCommentDto | null;
    childComments: PersonalGroupNoticeCommentDto[];
  };
};

/**
 * 퍼스널 그룹 공지사항 댓글의 댓글 생성 응답 DTO
 * 댓글에 답글을 달 때 서버에서 받는 데이터 구조
 */
export type CreatePersonalGroupNoticeReplyResponseDto = {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  version: number;
  id: number;
  content: string;
  anonymous: boolean;
  isSecret: boolean;
  writerId: string;
  writerName: string;
  relationshipObjectSeparateCd: string;
  relationshipObjectDistinguishNo: number;
  parentComment: {
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    version: number;
    id: number;
    content: string;
    anonymous: boolean;
    isSecret: boolean;
    writerId: string;
    writerName: string;
    relationshipObjectSeparateCd: string;
    relationshipObjectDistinguishNo: number;
  };
  childComments: PersonalGroupNoticeCommentDto[];
};

/**
 * 퍼스널 그룹 공지사항 목록 응답 DTO
 * 퍼스널 그룹의 공지사항 목록을 조회할 때 서버에서 받는 데이터 구조
 */
export type PersonalGroupNoticeDto = {
  personalgroupid: number;
  id: number;
  title: string;
  pinned: boolean;
  createdAt: string;
  viewCount: number;
  personalGroupTitle: string;
  hasFile: boolean;
};

/**
 * 퍼스널 그룹 공지사항 상세 응답 DTO
 * 퍼스널 그룹의 특정 공지사항 상세 내용을 조회할 때 서버에서 받는 데이터 구조
 */
export type PersonalGroupNoticeDetailDto = {
  id: number;
  personalGroupId: number;
  personalGroupTitle: string;
  viewCount: number;
  canEditable: boolean;
  title: string;
  content: string;
  createdAt: string;
  allowComment: boolean;
  pinned: boolean;
  files: {
    fileId: number;
    fileMimetype: string;
    fileName: string;
    fileExt: string;
    fileSize: number;
    fileKey: string;
  }[];
  prevId: number | null;
  nextId: number | null;
};

/**
 * 퍼스널 그룹 목록 응답 DTO
 * 퍼스널 그룹 목록을 조회할 때 서버에서 받는 데이터 구조
 */
export type PersonalGroupListDto = {
  id: number;
  title: string;
  createdat: string;
  viewcount: number;
  createdBy: string;
  memberCount: string;
};

/**
 * 퍼스널 그룹 상세 조회 응답 DTO
 * 퍼스널 그룹 상세 조회 시 서버에서 받는 데이터 구조
 */
export type PersonalGroupDetailDto = {
  id: number;
  title: string;
  description: string;
  personalGroupType: "OPEN" | "PRIVATE";
  requiresJoinApproval: boolean;
  personalGroupHashtagDto: PersonalGroupHashtagDto[];
  visibleJoinButton: boolean;
  visibleInProgressButton: boolean;
  visibleEditButton: boolean;
  visibleNoticeButton: boolean;
  visibleChannelButton: boolean;
  slackChannelId: string;
};

/**
 * 퍼스널 그룹 사용 가능한 해시태그 응답 DTO
 * 퍼스널 그룹 사용 가능한 해시태그를 조회할 때 서버에서 받는 데이터 구조
 */
export type PersonalGroupHashtagDto = {
  id: number;
  name: string;
};

/**
 * 특정 퍼스널 그룹 내 공지사항 목록 응답 DTO
 * 특정 퍼스널 그룹 내 공지사항 목록을 조회할 때 서버에서 받는 데이터 구조
 */
export type PersonalGroupNoticeListDto = {
  personalGroupId: string;
  id: number;
  pinned: boolean;
  title: string;
  categoryName: string;
  hasFile: boolean;
  createdAt: string;
  viewCount: number;
};
