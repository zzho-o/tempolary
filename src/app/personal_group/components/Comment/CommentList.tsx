"use client";

import { PersonalGroupNoticeCommentDto } from "@/api/personal_group/dto/personal_group.dto";
import CommentItem from "./CommentItem";

interface CommentListProps {
  comments: PersonalGroupNoticeCommentDto[];
  focusedReply: number | null;
  replyContent: string;
  onReplyFocus: (commentId: number) => void;
  onReplyContentChange: (content: string) => void;
  onCreateReply: (parentCommentId: number) => void;
  onCancelReply: () => void;
  isReplyPending: boolean;
}

const CommentList = ({
  comments,
  focusedReply,
  replyContent,
  onReplyFocus,
  onReplyContentChange,
  onCreateReply,
  onCancelReply,
  isReplyPending,
}: CommentListProps) => {
  // 중첩된 답글 렌더링 함수
  const renderNestedReplies = (childComments: PersonalGroupNoticeCommentDto[], level: number = 1) => {
    if (!childComments || childComments.length === 0) return null;

    return childComments
      .sort((a, b) => a.id - b.id)
      .map((childComment) => (
        <CommentItem
          key={childComment.id}
          comment={childComment}
          focusedReply={focusedReply}
          replyContent={replyContent}
          onReplyFocus={onReplyFocus}
          onReplyContentChange={onReplyContentChange}
          onCreateReply={onCreateReply}
          onCancelReply={onCancelReply}
          isReplyPending={isReplyPending}
          level={level}
        />
      ));
  };

  if (!comments || comments.length === 0) {
    return <div className="py-7 text-center text-semantic-label-neutral">댓글이 없습니다.</div>;
  }

  return (
    <div className="label1-reading-medium mb-10">
      {comments.map((comment) => (
        <div key={comment.id} className="pt-3 pb-7 border-b border-semantic-line-non-opaque-primary last:border-b-0">
          <CommentItem
            comment={comment}
            focusedReply={focusedReply}
            replyContent={replyContent}
            onReplyFocus={onReplyFocus}
            onReplyContentChange={onReplyContentChange}
            onCreateReply={onCreateReply}
            onCancelReply={onCancelReply}
            isReplyPending={isReplyPending}
          />

          {/* 답글 목록 */}
          {comment.childComments.length > 0 && renderNestedReplies(comment.childComments)}
        </div>
      ))}
    </div>
  );
};

export default CommentList;
