import { PersonalGroupNoticeCommentDto } from "@/api/personal_group/dto/personal_group.dto";

/**
 * 댓글과 답글을 모두 포함한 총 개수를 계산하는 함수
 * @param comments 댓글 목록
 * @returns 댓글과 답글을 모두 포함한 총 개수
 */
export const getTotalCommentCount = (comments: PersonalGroupNoticeCommentDto[] | undefined): number => {
  if (!comments) return 0;

  let totalCount = comments.length; // 댓글 개수

  // 각 댓글의 답글 개수 추가
  comments.forEach((comment) => {
    const countChildComments = (childComments: PersonalGroupNoticeCommentDto[]): number => {
      if (!childComments || childComments.length === 0) return 0;

      let count = childComments.length;
      childComments.forEach((childComment) => {
        count += countChildComments(childComment.childComments);
      });
      return count;
    };

    totalCount += countChildComments(comment.childComments);
  });

  return totalCount;
};
