"use client";

import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { PageLayout } from "@/components/layout";
import { CircleCautionIcon, LeftArrowIcon, ShareIcon } from "@/common/icons";
import { useRouter } from "next/navigation";
import AnswerCard from "@/app/learning-journal/components/AnswerCard";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CreateLearningJournalFeedbackDto,
  LearningJournalSubmissionDetailDto,
  LearningJournalSubmissionCommentListDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { learningJournalAPI } from "@/api/learning_journal";
import { useAuthStore } from "@/stores/useStore";
import ActionButton from "@/components/ActionButton/ActionButton";
import { toast } from "sonner";
import Snackbar from "@/components/customUi/Snackbar";
import { Input } from "@/components/ui/input";

// 폼 검증 스키마
const feedbackFormSchema = z.object({
  instructorFeedback: z.string().min(1, "피드백을 입력해주세요"),
  evaluation: z.enum(["PASS", "NONPASS"], {
    message: "평가를 선택해주세요",
  }),
});

// 댓글 제출을 위한 폼 스키마
const commentFormSchema = z.object({
  comment: z.string().min(1, "댓글을 입력해주세요"),
});

type FeedbackFormData = z.infer<typeof feedbackFormSchema>;
type CommentFormData = z.infer<typeof commentFormSchema>;

// Props 타입 정의
interface LearningJournalSubmissionDetailClientProps {
  submissionDetail?: LearningJournalSubmissionDetailDto;
  comments?: LearningJournalSubmissionCommentListDto;
}

// breadcrumb items
const breadcrumbItems = [{ label: "Learning Journal", href: "/learning-journal", isCurrentPage: true }];

// 날짜 포맷팅 함수
const formatDate = (dateString: string): string => {
  return new Date(dateString)
    .toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    .replace(/\./g, ".")
    .replace(/,/g, " ");
};

export default function LearningJournalSubmissionDetailClient({ submissionDetail, comments }: LearningJournalSubmissionDetailClientProps) {
  const router = useRouter();
  const { user } = useAuthStore();
  const [isCurrentUser, setIsCurrentUser] = useState(false);
  const queryClient = useQueryClient();
  // 유저 role에 따른 조건 분기
  const isProfessor = user?.role === "교수";

  useEffect(() => {
    setIsCurrentUser(user?.name === submissionDetail?.userName);
  }, [user, submissionDetail]);

  const handleShareClick = () => {
    const url = `${window.location.origin}/learning-journal/submissions/${submissionDetail?.id}`;
    navigator.clipboard.writeText(url);
    const toastPopupNode = <Snackbar title="링크가 복사되었습니다." description="해당 링크는 LXP 로그인 사용자만 열람 가능합니다." />;
    toast(toastPopupNode, {
      style: {
        background: "transparent", // 흰색 배경 제거
        boxShadow: "none", // 기본 그림자 제거
        border: "none", // 기본 테두리 제거
        marginLeft: "auto",
        marginRight: "auto",
      },
    });
  };

  // 피드백 저장을 위한 useMutation
  const createFeedbackMutation = useMutation({
    mutationFn: (feedbackData: CreateLearningJournalFeedbackDto) => learningJournalAPI.createLearningJournalFeedback(submissionDetail!.id, feedbackData),
    onSuccess: () => {
      toast.success("피드백을 저장하였습니다.");
      queryClient.invalidateQueries({
        queryKey: ["learningJournalSubmissionDetail"],
      });
      router.push(`/learning-journal/submissions/${submissionDetail?.id}`);
    },
    onError: (error) => {
      console.error("피드백 저장 실패:", error);
      toast.error("피드백 저장에 실패했습니다. 잠시 후 다시 시도해주세요");
    },
  });

  // 댓글 제출을 위한 useMutation
  const createCommentMutation = useMutation({
    mutationFn: (commentData: { comment: string }) => learningJournalAPI.createLearningJournalSubmissionComment(Number(submissionDetail?.id), commentData),
    onSuccess: () => {
      // 성공 시 폼 초기화
      commentForm.reset();
      // 댓글 목록 캐시 무효화하여 새로운 댓글 반영
      queryClient.invalidateQueries({
        queryKey: ["learningJournalSubmissionComments"],
      });
    },
    onError: (error) => {
      console.error("댓글 등록 실패:", error);
      toast.error("댓글 등록에 실패했습니다. 잠시 후 다시 시도해주세요");
    },
  });

  // react-hook-form 설정
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      instructorFeedback: "",
      evaluation: "PASS" as "PASS" | "NONPASS",
    },
  });

  // 댓글 폼을 위한 react-hook-form 설정
  const commentForm = useForm<CommentFormData>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: {
      comment: "",
    },
  });

  // 댓글 제출 처리 함수
  const onSubmitComment = (data: CommentFormData) => {
    createCommentMutation.mutate({ comment: data.comment });
  };

  // submissionDetail이 로드되면 폼 값 업데이트
  useEffect(() => {
    if (submissionDetail) {
      reset({
        instructorFeedback: submissionDetail.instructorFeedback || "",
        evaluation: (submissionDetail.evaluation === "PASS" ? "PASS" : "NONPASS") as "PASS" | "NONPASS",
      });
    }
  }, [submissionDetail, reset]);

  // 폼 제출 처리 (Save 버튼용)
  const onSubmit = (data: FeedbackFormData) => {
    const feedbackData: CreateLearningJournalFeedbackDto = {
      instructorFeedback: data.instructorFeedback,
      evaluation: data.evaluation,
    };

    // useMutation을 사용하여 피드백 저장
    createFeedbackMutation.mutate(feedbackData);
  };

  // 현재 선택된 평가 값
  const selectedEvaluation = watch("evaluation");

  return (
    <>
      <PageLayout>
        {/* Breadcrumb */}
        <section className="flex items-center gap-3 mb-7 lg:mb-[68px]">
          <LeftArrowIcon stroke="#171719" onClick={() => router.push("/learning-journal")} className="cursor-pointer" />
          <CommonBreadcrumb items={breadcrumbItems} />
        </section>

        {/* 제출자 정보 */}
        <div className={cn(!isProfessor && "flex gap-3")}>
          <section className={cn("flex flex-col gap-2 pb-5 mb-[18px]", isProfessor && "border-b border-semantic-line-non-opaque-primary mb-6")}>
            <div className="flex gap-3">
              <span className="heading2-medium text-semantic-label-regular">{submissionDetail?.userName}</span>
              {submissionDetail?.status === "LATED" && (
                <div className="flex h-[26px] items-center gap-1 px-2 border border-semantic-negative text-semantic-negative label1-reading-medium">
                  <CircleCautionIcon />
                  LATE
                </div>
              )}
            </div>
            {isProfessor && <p className="label2-medium text-semantic-label-neutral">{`${submissionDetail?.subjectName} ${submissionDetail?.userId}`}</p>}
          </section>

          {!isProfessor && isCurrentUser && (
            <>
              <ActionButton className="ml-auto" onClick={handleShareClick}>
                <ShareIcon fill="currentColor" />
              </ActionButton>
            </>
          )}
        </div>

        {/* 답변 섹션 */}
        <section className="flex flex-col gap-[52px] mb-18">
          {/* 과목 정보 */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center gap-2 body1-reading-medium">
              <span className="text-semantic-label-regular">{submissionDetail?.courseName}</span>
              <span className="text-hy-blue">{submissionDetail?.week}주차</span>
            </div>
            <p className="headline1-bold text-semantic-label-regular">{submissionDetail?.learningJournalTitle}</p>
          </section>

          {/* 답변 목록 */}
          {submissionDetail?.journalSubmissionItems
            .sort((a, b) => a.order - b.order)
            .map((item) => (
              <AnswerCard
                key={item.id}
                questionType={item.questionType as "LONG_TEXT" | "FILE_OR_IMAGE" | "VIDEO" | "EVALUATION_SCORE" | "SHORT_TEXT"}
                questionNumber={item.order}
                question={item.question}
                answer={item.answer}
                files={item.files.map((file) => file)}
              />
            ))}
        </section>

        {/* 동료 피드백 섹션 */}
        <section className="flex flex-col gap-2 mb-18">
          <div className="flex flex-col heading2-medium lg:headline1-bold text-semantic-label-regular border-b border-semantic-line-non-opaque-primary pb-4 lg:pb-[18px]">
            <p className="mb-4"> Collegue&apos;s Feedback</p>
            {!isProfessor && !isCurrentUser && (
              <form onSubmit={commentForm.handleSubmit(onSubmitComment)} className="flex flex-col gap-2">
                <Controller
                  name="comment"
                  control={commentForm.control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="댓글 추가..."
                      className="mb-2 lebel2-regular placeholder:text-semantic-label-assistive placeholder:label2-regular"
                    />
                  )}
                />
                <Button type="submit" className="bg-hy-blue hover:bg-hy-blue/90 text-white ml-auto" disabled={createCommentMutation.isPending}>
                  {createCommentMutation.isPending ? "Submitting..." : "Submit"}
                </Button>
              </form>
            )}
          </div>
          {comments?.items.map((feedback) => (
            <article key={feedback.id} className="py-7 border-b border-semantic-line-non-opaque-primary">
              <div className="flex items-center gap-2 label1-reading-medium mb-[10px]">
                <span className="text-hy-blue">{feedback.userName}</span>
                <span className="text-semantic-label-alternative">{feedback.subjectName}</span>
                <span className="label2-medium text-semantic-label-neutral ml-auto">{formatDate(feedback.createdAt)}</span>
              </div>
              <p className="label1-reading-medium text-semantic-label-regular">{feedback.comment}</p>
            </article>
          ))}
        </section>

        {/* 교수자 평가 섹션 */}
        {isProfessor && submissionDetail?.feedbackAvailable ? (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-9 mb-[46px] lg:mb-[62px]">
            <section className="flex flex-col gap-2">
              <span className="label1-reading-bold">Instructor Feedback</span>
              <Textarea
                {...register("instructorFeedback")}
                className="min-h-[100px] placeholder:label2-regular placeholder:text-semantic-label-assistive resize-none lg:min-h-[194px]"
                placeholder="상세 내용을 입력해주세요"
              />
              {errors.instructorFeedback && <p className="text-red-500 text-sm">{errors.instructorFeedback.message}</p>}
            </section>
            <section className="flex flex-col gap-2">
              <span className="label1-reading-bold">Evaluation</span>
              <div className="flex gap-2">
                <input type="radio" id="pass" value="PASS" {...register("evaluation")} className="hidden" />
                <label
                  htmlFor="pass"
                  className={cn(
                    "flex-1 lg:w-[156px] lg:flex-none py-2 px-4 text-center border rounded-[8px] label2-bold cursor-pointer",
                    selectedEvaluation === "PASS"
                      ? "bg-hy-blue-gray border-hy-blue text-hy-blue"
                      : "border-hy-menu-light-gray text-hy-menu-light-gray hover:bg-hy-blue-gray",
                  )}>
                  Pass
                </label>

                <input type="radio" id="nonpass" value="NONPASS" {...register("evaluation")} className="hidden" />
                <label
                  htmlFor="nonpass"
                  className={cn(
                    "flex-1 lg:w-[156px] lg:flex-none py-2 px-4 text-center border rounded-[8px] label2-bold cursor-pointer",
                    selectedEvaluation === "NONPASS"
                      ? "bg-hy-blue-gray border-hy-blue text-hy-blue"
                      : "border-hy-menu-light-gray text-hy-menu-light-gray hover:bg-hy-blue-gray",
                  )}>
                  Non-Pass
                </label>
              </div>
              {errors.evaluation && <p className="text-red-500 text-sm">{errors.evaluation.message}</p>}
            </section>
          </form>
        ) : (
          <section className="flex flex-col gap-9 mb-[46px] lg:mb-[62px]">
            <section className="flex flex-col gap-2">
              <span className="label1-reading-bold">Instructor Feedback</span>
              <div className="p-4 bg-semantic-fill-normal rounded-[8px] body1-reading-medium text-semantic-label-regular">
                <p className="whitespace-normal">{submissionDetail?.instructorFeedback}</p>
              </div>
            </section>
            <section className="flex flex-col gap-2">
              <span className="label1-reading-bold">Evaluation</span>
              <div className="flex gap-2">
                <div
                  className={cn(
                    "flex-1 lg:w-[156px] lg:flex-none py-2 px-4 text-center border rounded-[8px] label2-bold",
                    submissionDetail?.evaluation === "PASS"
                      ? "bg-hy-blue-gray border-hy-blue text-hy-blue"
                      : "border-hy-menu-light-gray text-hy-menu-light-gray",
                  )}>
                  Pass
                </div>
                <div
                  className={cn(
                    "flex-1 lg:w-[156px] lg:flex-none py-2 px-4 text-center border rounded-[8px] label2-bold",
                    submissionDetail?.evaluation === "NONPASS"
                      ? "bg-hy-blue-gray border-hy-blue text-hy-blue"
                      : "border-hy-menu-light-gray text-hy-menu-light-gray",
                  )}>
                  Non-Pass
                </div>
              </div>
            </section>
          </section>
        )}

        {/* 컨트롤 버튼 섹션 */}

        <section className="flex justify-center items-center px-5 py-[11px] rounded-t-[8px] shadow-[0_-2px_12px_0_rgba(0,0,0,0.08)] -mx-5 -mb-7 lg:shadow-none lg:mx-0 lg:mb-0 lg:px-0 lg:py-0">
          {isProfessor && submissionDetail?.feedbackAvailable ? (
            <Button type="submit" variant="solid" className="w-full h-10 lg:w-[200px]" onClick={handleSubmit(onSubmit)}>
              Save
            </Button>
          ) : (
            <Button type="button" variant="solid" className="w-full h-10 lg:w-[200px]" onClick={() => router.push("/learning-journal")}>
              Close
            </Button>
          )}
        </section>
      </PageLayout>
    </>
  );
}
