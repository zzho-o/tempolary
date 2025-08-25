"use client";
import { useParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { noticeAPI } from "@/api/notice/api";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Margin from "@/components/Margin";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import { formatDateTimeToDate, formatNumber } from "@/common/utils";
import { useAuthStore } from "@/stores/useStore";
import { CreateCommentReqDto } from "@/api/notice/dto/notice.dto";
import { LeftArrowIcon, RightArrowIcon } from "@/common/icons";
import { Comment } from "./components/comment";
import { PageLayout } from "@/components/layout";
import { toast } from "sonner";
import parse from "html-react-parser";
import { MobileBottomFloating } from "@/components";

const breadcrumbItems = [{ label: "공지사항", isCurrentPage: true }];
const NoticeDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  /**
   * api
   */
  const { data: noticeData } = useQuery({
    queryKey: ["noticeDetail", id],
    queryFn: () => noticeAPI.getNoticeDetail(Number(id)),
  });

  const { mutate: createComment } = useMutation({
    mutationFn: ({ content, anonymous = false, isSecret = false }: CreateCommentReqDto) =>
      noticeAPI.createComment(Number(id), { content, anonymous, isSecret }),
    onSuccess: () => {
      setIsRootFocused(false);
      queryClient.invalidateQueries({ queryKey: ["commentList", id] });
      if (rootInputRef.current) {
        rootInputRef.current.value = "";
      }
    },
  });

  const { mutate: createReply } = useMutation({
    mutationFn: ({ content, anonymous = false, isSecret = false, parentId }: CreateCommentReqDto & { parentId: number }) =>
      noticeAPI.createReply(Number(id), parentId, { content, anonymous, isSecret }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["commentList", id] });
    },
  });

  const { data: commentList } = useQuery({
    queryKey: ["commentList", id],
    queryFn: () => noticeAPI.getCommentList(Number(id)),
    enabled: !!noticeData?.allowComment,
  });

  // 상단
  const [isRootFocused, setIsRootFocused] = useState(false);
  const rootInputRef = useRef<HTMLInputElement>(null);

  return (
    <PageLayout>
      <div className="flex items-center">
        <Image
          src="/arrow_left.svg"
          alt="arrow_left"
          width={10}
          height={20}
          className="w-[10px] h-[20px] mr-[13px] cursor-pointer"
          draggable={false}
          onClick={() => router.push(`/notice`)}
        />
        <CommonBreadcrumb items={breadcrumbItems} />
      </div>
      <Margin H={40} />
      <div className="flex items-center gap-2 mb-2">
        <div className="hidden lg:flex mr-2 px-[10px] py-[4px] caption1-medium justify-center items-center gap-[10px] border border-hy-blue-gray text-hy-blue">
          {noticeData?.categoryName}
        </div>
        <div className="heading2-medium">
          <span>{noticeData?.title}</span>
        </div>
      </div>
      <div className="label2-medium flex justify-between items-center text-semantic-label-neutral">
        <div>
          <span>{formatDateTimeToDate(noticeData?.createdAt)}</span>
        </div>
        <div className="flex items-center">
          <span>
            {noticeData?.createdBy} {noticeData?.roleName}
          </span>
          <Margin W={16} />
          {noticeData?.allowComment && (
            <span>
              {/* 댓글 조회수  */}
              {`댓글 ${commentList?.length || 0}`}
            </span>
          )}
          <Margin W={16} />
          <span>{`조회수 ${formatNumber(noticeData?.viewCount || 0)}`}</span>
        </div>
      </div>
      <Margin H={20} />
      <div className="w-full h-[1px] bg-[#ecedee]" />
      <Margin H={24} />
      <div className="body1-reading-medium">{noticeData?.content ? parse(noticeData.content) : null}</div>

      <Margin H={28} />
      {/* 첨부파일 */}
      {noticeData?.files && noticeData.files.length > 0 && (
        <div className="flex flex-col items-start gap-[10px]">
          {noticeData.files.map((file, index) => (
            <button
              key={index}
              onClick={async () => {
                try {
                  const downloadUrl = await noticeAPI.downloadFile(String(file.fileId));
                  // 파일 다운로드를 위한 임시 링크 생성
                  const link = document.createElement("a");
                  link.href = downloadUrl;
                  link.download = file.fileName;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } catch (error) {
                  console.error("파일 다운로드 실패:", error);
                  toast.error("파일 다운로드에 실패했습니다.");
                }
              }}
              className="inline-flex gap-2 border border-hy-blue bg-hy-blue-gray rounded-[8px] px-4 py-2 cursor-pointer">
              <span className="body1-reading-medium text-hy-blue truncate max-w-[400px]">{file.fileName}</span>
            </button>
          ))}
        </div>
      )}

      {/* 작성자용 수정버튼 */}
      {user?.role === "관리자" ? (
        <div className="lg:my-7 mt-7 mb-[60px] flex w-full justify-center">
          <Button variant="solid" size="medium" className="w-[120px]" onClick={() => router.push(`/notice/edit-notice/${id}`)}>
            수정
          </Button>
        </div>
      ) : null}

      {noticeData?.allowComment && (
        <>
          {/* 댓글 입력란 */}
          <div className="label1-reading-medium text-hy-blue mb-2">
            <span>{user?.name}</span>
          </div>
          <Input
            ref={rootInputRef}
            placeholder="댓글 추가..."
            className="h-[40px]"
            onFocus={() => setIsRootFocused(true)}
            onBlur={(e) => {
              if (!e.target.value) setIsRootFocused(false);
            }}
          />
          <div className="h-[60px] mt-[16px]">
            <Margin H={8} />
            {isRootFocused && (
              <div className="flex justify-end gap-[8px]">
                <Button variant="solid_grey" size="small" onClick={() => setIsRootFocused(false)}>
                  취소
                </Button>
                <Button
                  variant="solid"
                  size="small"
                  onClick={() => {
                    if (rootInputRef.current?.value) {
                      createComment({ content: rootInputRef.current?.value });
                    }
                  }}>
                  등록
                </Button>
              </div>
            )}
          </div>
          <div className="heading2-medium">
            <span>{`댓글 ${commentList?.length}건`}</span>
          </div>
          <Margin H={16} />
          <div className="w-full h-[1px] bg-[#ecedee]" />
          {/* 공지사항 댓글들 */}
          <div className="label1-reading-medium">
            <span>
              {commentList?.map((item) => (
                <div key={item.id}>
                  <Comment comment={item} createReply={createReply} />
                  <div className="w-full h-[1px] bg-[#ecedee]" />
                </div>
              ))}
            </span>
          </div>
        </>
      )}

      <div className="flex items-center justify-between mt-[66px] hidden lg:flex">
        {/* between용 빈태그 */}
        <div />
        {/* notice 홈 버튼 */}
        <Button variant="solid_grey" size="medium" className="w-[120px]" onClick={() => router.push("/notice")}>
          목록으로
        </Button>
        {/* 페이지 라우팅 버튼 */}
        <div className="flex gap-[8px]">
          <div className="flex flex-col items-center">
            <div
              className={`flex w-[32px] h-[32px] justify-center items-center  border border-[rgba(219,220,223,0.52)] ${noticeData?.prevId ? "cursor-pointer" : "cursor-not-allowed"}`}
              onClick={() => noticeData?.prevId && router.replace(`/notice/${noticeData?.prevId}`)}>
              <LeftArrowIcon disabled={!noticeData?.prevId} stroke="#000" />
            </div>
            <Margin H={3} />
            <div className="caption1-medium">
              <span>이전</span>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <div
              className={`flex w-[32px] h-[32px] justify-center items-center  border border-[rgba(219,220,223,0.52)] ${noticeData?.nextId ? "cursor-pointer" : "cursor-not-allowed"}`}
              onClick={() => noticeData?.nextId && router.replace(`/notice/${noticeData?.nextId}`)}>
              <RightArrowIcon disabled={!noticeData?.nextId} stroke="#000" />
            </div>
            <Margin H={3} />
            <div className="caption1-medium">
              <span>다음</span>
            </div>
          </div>
        </div>
      </div>

      <MobileBottomFloating>
        <div className="flex items-center justify-between">
          <Button variant="solid_grey" size="medium" className="w-[120px]" onClick={() => router.push("/notice")}>
            목록으로
          </Button>
          {/* 페이지 라우팅 버튼 */}
          <div className="flex gap-[8px]">
            <div className="flex flex-col items-center">
              <div
                className={`flex w-[32px] h-[32px] justify-center items-center  border border-[rgba(219,220,223,0.52)] ${noticeData?.prevId ? "cursor-pointer" : "cursor-not-allowed"}`}
                onClick={() => noticeData?.prevId && router.replace(`/notice/${noticeData?.prevId}`)}>
                <LeftArrowIcon disabled={!noticeData?.prevId} stroke="#000" />
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div
                className={`flex w-[32px] h-[32px] justify-center items-center  border border-[rgba(219,220,223,0.52)] ${noticeData?.nextId ? "cursor-pointer" : "cursor-not-allowed"}`}
                onClick={() => noticeData?.nextId && router.replace(`/notice/${noticeData?.nextId}`)}>
                <RightArrowIcon disabled={!noticeData?.nextId} stroke="#000" />
              </div>
            </div>
          </div>
        </div>
      </MobileBottomFloating>
      <div className="lg:hidden mb-[60px]" />
    </PageLayout>
  );
};

export default NoticeDetailPage;
