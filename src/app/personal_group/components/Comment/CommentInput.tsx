"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthUserDto } from "@/api/auth/dto/auth.dto";

interface CommentInputProps {
  user: AuthUserDto | null;
  commentContent: string;
  onCommentContentChange: (content: string) => void;
  onCreateComment: () => void;
  isPending: boolean;
  placeholder?: string;
  buttonText?: string;
}

const CommentInput = ({
  user,
  commentContent,
  onCommentContentChange,
  onCreateComment,
  isPending,
  placeholder = "댓글 추가...",
  buttonText = "등록",
}: CommentInputProps) => {
  return (
    <div className="flex gap-2 flex-col mb-8">
      <span className="label1-reading-medium text-hy-blue">{user?.name}</span>
      <div className="flex flex-col lg:flex-row gap-2">
        <Input
          placeholder={placeholder}
          className="h-10 placeholder:label2-regular placeholder:text-semantic-label-assistive"
          value={commentContent}
          onChange={(e) => onCommentContentChange(e.target.value)}
        />
        <Button variant="solid" className="" onClick={onCreateComment} disabled={isPending}>
          {isPending ? "등록 중..." : buttonText}
        </Button>
      </div>
    </div>
  );
};

export default CommentInput;
