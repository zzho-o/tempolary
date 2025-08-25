"use client";

import { PersonalGroupNoticeCommentDto } from "@/api/personal_group/dto/personal_group.dto";
import { formatDateTimeToCustomFormat } from "@/common/utils/dateUtile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRef } from "react";

interface CommentItemProps {
  comment: PersonalGroupNoticeCommentDto;
  focusedReply: number | null;
  replyContent: string;
  onReplyFocus: (commentId: number) => void;
  onReplyContentChange: (content: string) => void;
  onCreateReply: (parentCommentId: number) => void;
  onCancelReply: () => void;
  isReplyPending: boolean;
  level?: number;
}

const CommentItem = ({
  comment,
  focusedReply,
  replyContent,
  onReplyFocus,
  onReplyContentChange,
  onCreateReply,
  onCancelReply,
  isReplyPending,
  level = 0,
}: CommentItemProps) => {
  const replyInputRef = useRef<HTMLInputElement>(null);

  return (
    <article className={`pt-4 ${level > 0 ? `ml-${level * 5}` : ""}`}>
      {/* 유저 정보 */}
      <div className="flex items-center justify-between mb-[10px]">
        <div className="flex items-center gap-3">
          <div className="text-hy-blue label1-reading-medium">
            {/* 유저 이름 */}
            {comment.anonymous ? `익명 ${comment.id}` : comment.writerName}
          </div>
          <div className="label2-medium text-semantic-label-neutral">
            <span>
              {/* createAt */}
              {formatDateTimeToCustomFormat(comment.createdAt)}
            </span>
          </div>
        </div>
        <div className="label2-medium text-semantic-label-regular cursor-pointer" onClick={() => onReplyFocus(comment.id)}>
          <span>답글</span>
        </div>
      </div>

      {/* 댓글 내용 */}
      <span className="label1-normal-medium text-semantic-label-regular">{comment.content}</span>

      {/* 답글 등록 input 렌더링 */}
      {focusedReply === comment.id && (
        <div className={`mt-4 ${level > 0 ? `ml-${(level + 1) * 5}` : "ml-5"}`}>
          <div className="flex items-end mb-2">
            <div className="text-hy-blue">
              {/* 로그인한 유저 이름 */}
              <span>
                {level > 0 ? "답글 - " : ""}
                {comment.writerName}
              </span>
            </div>
          </div>

          <Input
            ref={replyInputRef}
            placeholder="답글 추가..."
            className="h-10 mb-2 label1-normal-medium text-semantic-label-regular placeholder:label1-normal-medium placeholder:text-semantic-label-assistive"
            value={replyContent}
            onChange={(e) => onReplyContentChange(e.target.value)}
            onBlur={(e) => {
              if (!e.target.value) {
                onCancelReply();
              }
            }}
          />

          <div className="flex justify-end gap-2">
            <Button variant="solid_grey" size="small" onClick={onCancelReply}>
              취소
            </Button>
            <Button variant="solid" size="small" onClick={() => onCreateReply(comment.id)} disabled={isReplyPending}>
              {isReplyPending ? "등록 중..." : "등록"}
            </Button>
          </div>
        </div>
      )}
    </article>
  );
};

export default CommentItem;
