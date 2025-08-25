"use client";
import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { personalGroupAPI } from "@/api/personal_group/api";
import { PageLayout } from "@/components/layout";
import { LeftArrowIcon, RightArrowIcon } from "@/common/icons";
import { useAuthStore } from "@/stores/useStore";
import { getTotalCommentCount } from "../../../utils/commentUtils";
import { CommentList, CommentInput } from "../../../components/Comment";
import { Button } from "@/components/ui/button";
import parse from "html-react-parser";
import { format } from "date-fns";
import FileDownloadButton from "./components/FileDownloadButton";

const breadcrumbItems = [{ label: "공지사항", isCurrentPage: true }];

const PersonalGroupNoticeDetailPage = () => {
  const { personalGroupId, noticeId } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  // 로그인한 유저 조회
  const { user } = useAuthStore();

  // 공지사항 상세 조회
  const { data: personalGroupNoticeDetail } = useQuery({
    queryKey: ["personalGroupNoticeDetail", personalGroupId, noticeId],
    queryFn: () => personalGroupAPI.getNoticeDetail(Number(personalGroupId), Number(noticeId)),
  });

  // 공지사항에 달린 댓글 목록 조회
  const { data: comments } = useQuery({
    queryKey: ["personalGroupNoticeComments", personalGroupId, noticeId],
    queryFn: () => personalGroupAPI.getNoticeComments(Number(personalGroupId), Number(noticeId)),
  });

  // 댓글 등록
  const createCommentMutation = useMutation({
    mutationFn: (data: { content: string; anonymous: boolean; isSecret: boolean }) =>
      personalGroupAPI.createNoticeComment(Number(personalGroupId), Number(noticeId), data),
    onSuccess: () => {
      // 댓글 등록 성공 시 댓글 목록을 다시 조회
      queryClient.invalidateQueries({
        queryKey: ["personalGroupNoticeComments", personalGroupId, noticeId],
      });
      // 입력 필드 초기화
      setCommentContent("");
      if (rootInputRef.current) {
        rootInputRef.current.value = "";
      }
    },
    onError: (error) => {
      console.error("댓글 등록 실패:", error);
      alert("댓글 등록에 실패했습니다.");
    },
  });

  // 댓글 입력 상태
  const [commentContent, setCommentContent] = useState("");
  const [replyContent, setReplyContent] = useState("");

  // 댓글 등록 핸들러
  const handleCreateComment = () => {
    if (!commentContent.trim()) {
      alert("댓글 내용을 입력해주세요.");
      return;
    }

    createCommentMutation.mutate({
      content: commentContent.trim(),
      anonymous: false,
      isSecret: false,
    });
  };

  // 댓글의 답글 등록
  const createReplyMutation = useMutation({
    mutationFn: (data: { content: string; anonymous: boolean; isSecret: boolean }) => {
      if (!focusedReply) {
        throw new Error("부모 댓글 ID가 없습니다.");
      }
      return personalGroupAPI.createNoticeReply(Number(personalGroupId), Number(noticeId), focusedReply, data);
    },
    onSuccess: () => {
      // 답글 등록 성공 시 댓글 목록을 다시 조회
      queryClient.invalidateQueries({
        queryKey: ["personalGroupNoticeComments", personalGroupId, noticeId],
      });
      // 답글 입력 필드 초기화
      setReplyContent("");
      setFocusedReply(null);
    },
    onError: (error) => {
      console.error("답글 등록 실패:", error);
      alert("답글 등록에 실패했습니다.");
    },
  });

  // 대댓글
  const [focusedReply, setFocusedReply] = useState<number | null>(null);
  const replyInputRefs = useRef<{ [commentId: number]: HTMLInputElement | null }>({});
  const handleRefFocus = (commentId: number) => {
    setFocusedReply(commentId);
    setTimeout(() => {
      replyInputRefs.current[commentId]?.focus();
    }, 0);
  };

  // 답글 등록 핸들러 (댓글에 답글 달기)
  const handleCreateReply = () => {
    if (!replyContent.trim()) {
      alert("답글 내용을 입력해주세요.");
      return;
    }

    createReplyMutation.mutate({
      content: replyContent.trim(),
      anonymous: false,
      isSecret: false,
    });
  };

  // 상단
  const rootInputRef = useRef<HTMLInputElement>(null);

  // 컨트롤 영역 렌더링
  const renderControlArea = () => {
    return (
      <section className="mt-auto">
        {/* 모바일 버전 */}
        <div className="flex items-center justify-between fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_12px_0_rgba(0,0,0,0.08)] px-5 py-[11px] rounded-t-[8px] lg:hidden">
          {/* notice 홈 버튼 */}
          <Button
            variant="solid_grey"
            size="medium"
            className="w-[132px] body2-normal-bold text-semantic-label-alternative"
            onClick={() => router.push(`/personal_group/${personalGroupId}`)}>
            목록으로
          </Button>
          {/* 페이지 라우팅 버튼 */}
          <div className="flex gap-2">
            <button
              className="flex size-8 justify-center items-center border border-semantic-line-non-opaque-primary disabled:opacity-30 disabled:cursor-not-allowed"
              disabled={!personalGroupNoticeDetail?.prevId}
              onClick={() => router.push(`/personal_group/${personalGroupId}/noticeDetail/${personalGroupNoticeDetail?.prevId}`)}>
              <LeftArrowIcon stroke="#171719" />
            </button>
            <button
              className="flex size-8 justify-center items-center border border-semantic-line-non-opaque-primary disabled:opacity-0 disabled:cursor-not-allowed"
              disabled={!personalGroupNoticeDetail?.nextId}
              onClick={() => router.push(`/personal_group/${personalGroupId}/noticeDetail/${personalGroupNoticeDetail?.nextId}`)}>
              <RightArrowIcon stroke="#171719" />
            </button>
          </div>
        </div>

        {/* 데스크탑 버전 */}
        <div className="lg:flex items-center justify-between hidden">
          {/* 빈 공간으로 목록으로 버튼을 가운데로 밀어냄 */}
          <div />
          <Button
            variant="solid_grey"
            size="medium"
            className="w-[132px] body2-normal-bold text-semantic-label-alternative"
            onClick={() => router.push(`/personal_group/${personalGroupId}`)}>
            목록으로
          </Button>
          {/* 페이지 라우팅 버튼 */}
          <div className="flex gap-2 *:cursor-pointer">
            <button
              className="flex flex-col items-center disabled:opacity-30 disabled:cursor-not-allowed"
              disabled={!personalGroupNoticeDetail?.prevId}
              onClick={() => router.push(`/personal_group/${personalGroupId}/noticeDetail/${personalGroupNoticeDetail?.prevId}`)}>
              <div className="flex size-8 justify-center items-center border border-semantic-line-non-opaque-primary ">
                <LeftArrowIcon stroke="#171719" />
              </div>
              <span className="caption1-medium text-semantic-label-neutral">이전</span>
            </button>
            <button
              className="flex flex-col items-center disabled:opacity-30 disabled:cursor-not-allowed"
              disabled={!personalGroupNoticeDetail?.nextId}
              onClick={() => router.push(`/personal_group/${personalGroupId}/noticeDetail/${personalGroupNoticeDetail?.nextId}`)}>
              <div className="flex size-8 justify-center items-center border border-semantic-line-non-opaque-primary">
                <RightArrowIcon stroke="#171719" />
              </div>
              <span className="caption1-medium text-semantic-label-neutral">다음</span>
            </button>
          </div>
        </div>
      </section>
    );
  };

  return (
    <PageLayout>
      <div className="flex flex-col min-h-[calc(100vh-144px)]">
        {/* 메인 콘텐츠 영역 */}
        <div className="flex-1 mb-16 lg:mb-0">
          {/* Breadcrumb */}
          <section className="flex gap-3 items-center mb-7 lg:mb-10">
            <LeftArrowIcon className="cursor-pointer" onClick={() => router.push(`/personal_group/${personalGroupId}`)} stroke="#171719" />
            <CommonBreadcrumb items={breadcrumbItems} />
          </section>

          {/* 헤더 */}
          <div className="flex flex-col gap-2 justify-between border-b border-semantic-line-non-opaque-primary pb-5 mb-6">
            <h2 className="heading2-medium">{personalGroupNoticeDetail?.title}</h2>
            <div className="label2-medium flex justify-between items-center text-semantic-label-neutral">
              <span>{personalGroupNoticeDetail?.createdAt ? format(personalGroupNoticeDetail.createdAt, "yyyy-MM-dd") : ""}</span>
              <div className="flex gap-4">
                <span className="w-[110px] lg:w-[200px] text-right truncate block">{personalGroupNoticeDetail?.personalGroupTitle}</span>
                <span>댓글 {getTotalCommentCount(comments)}</span>
                <span>조회수 {personalGroupNoticeDetail?.viewCount}</span>
              </div>
            </div>
          </div>

          {/* 내용 */}
          <section className="body1-reading-medium mb-7">{personalGroupNoticeDetail?.content ? parse(personalGroupNoticeDetail.content) : null}</section>

          {/* 첨부 파일 목록 */}
          {personalGroupNoticeDetail?.files && personalGroupNoticeDetail?.files.length > 0 && (
            <section className="flex flex-col gap-[10px] mb-7">
              {personalGroupNoticeDetail?.files.map((file) => (
                <FileDownloadButton key={file.fileId} fileId={file.fileId} fileName={file.fileName} />
              ))}
            </section>
          )}

          {/* 작성자용 수정버튼 */}
          {personalGroupNoticeDetail?.canEditable && (
            <div className="flex w-full justify-center mb-10">
              <Button variant="solid" size="medium" onClick={() => router.push(`/personal_group/${personalGroupId}/noticeDetail/${noticeId}/edit`)}>
                수정
              </Button>
            </div>
          )}

          {/* 댓글 입력란 */}
          <CommentInput
            user={user}
            commentContent={commentContent}
            onCommentContentChange={setCommentContent}
            onCreateComment={handleCreateComment}
            isPending={createCommentMutation.isPending}
          />

          {/* 댓글 헤더 */}
          <div className="heading2-medium pb-4 border-b border-semantic-line-non-opaque-primary">
            <span>{`댓글 ${getTotalCommentCount(comments)}건`}</span>
          </div>

          {/* 댓글 목록 */}
          <CommentList
            comments={comments || []}
            focusedReply={focusedReply}
            replyContent={replyContent}
            onReplyFocus={handleRefFocus}
            onReplyContentChange={setReplyContent}
            onCreateReply={handleCreateReply}
            onCancelReply={() => {
              setFocusedReply(null);
              setReplyContent("");
            }}
            isReplyPending={createReplyMutation.isPending}
          />
        </div>

        {/* 컨트롤 영역 */}
        {renderControlArea()}
      </div>
    </PageLayout>
  );
};

export default PersonalGroupNoticeDetailPage;
