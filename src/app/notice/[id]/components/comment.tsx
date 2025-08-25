import { CommentResDto } from "@/api/notice/dto/notice.dto";
import { formatDateTimeToDateAndTime } from "@/common/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Margin from "@/components/Margin";
import { useRef, useState } from "react";

interface CommentProps {
  comment: CommentResDto;
  createReply: ({content, parentId}: {content: string, parentId: number}) => void;
}

export const Comment = ({ comment, createReply }: CommentProps) => {
  const [openReply, setOpenReply] = useState<boolean>(false);
  const replyInputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <Margin H={28} />
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="text-hy-blue">
            {comment.anonymous ? "익명" : comment.writerName}
          </div>
          <Margin W={12} />
          <div className="text-semantic-label-neutral">
            <span>
              {formatDateTimeToDateAndTime(comment.createdAt)}
            </span>
          </div>
        </div>
        <div
          className={`label2-medium ${openReply ? "cursor-default" : "cursor-pointer"}`}
          onClick={(e) => {
            e.stopPropagation();
            if (openReply) return;
            setOpenReply(true);
            setTimeout(() => {
              replyInputRef.current?.focus();
            }, 0);
          }}
        >
          <span className={`${openReply ? "text-gray-500" : ""}`}>답글</span>
        </div>
      </div>
      <Margin H={10} />
      <span>
        {comment.content}
      </span>
      {openReply && (
        <div 
          className="mt-[25px] ml-[20px]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-end">
            <div className="text-hy-blue">
              <span>답글 - </span>
              {/* 댓글 유저 이름 */}
              <span>{comment.anonymous ? "익명" : comment.writerName}</span>
            </div>
          </div>
          <Margin H={8} />
          <Input
            ref={replyInputRef}
            placeholder="댓글 추가..."
            className="h-[40px] w-full"
            onBlur={(e) => {
              if (!e.target.value) {
                setTimeout(() => {
                  setOpenReply(false);
                }, 0);
              }
            }}
          />
          <div className="flex justify-end gap-[8px] mt-[16px]">
            <Button
              variant="solid_grey"
              size="small"
              className="flex-1 lg:flex-none lg:w-[62px]"
              onClick={() => setOpenReply(false)}
            >
              취소
            </Button>
            <Button variant="solid" size="small"
              className="flex-1 lg:flex-none lg:w-[62px]"
              onClick={() => {
                if (replyInputRef.current?.value) {
                  createReply({
                    content: replyInputRef.current?.value,
                    parentId: comment.id,
                  });
                  setOpenReply(false);
                  replyInputRef.current!.value = "";
                }
              }}
            >
              등록
            </Button>
          </div>
        </div>
      )}
      <Margin H={26} />
      <div className="label1-reading-medium ml-[20px]">
        <span>
          {comment.childComments?.map((child) => (
            <Comment key={child.id} comment={child} createReply={createReply} />
          ))}
        </span>
      </div>
    </div>
  );
};