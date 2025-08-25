"use client";

import { PersonalGroupListDto } from "@/api/personal_group/dto/personal_group.dto";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/stores/useStore";
import { PaginationResDto } from "@/api/dto";
import { formatDateToDateFormat } from "@/common/utils";
import { SortIcon } from "@/common/icons";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState } from "react";
import { usePersonalGroupStore } from "stores/usePersonalGroupStore";
import { useRouter } from "next/navigation";
import { personalGroupAPI } from "@/api/personal_group/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface PersonalGroupDesktopProps {
  personalGroupList?: PaginationResDto<PersonalGroupListDto>;
  searchKeyword: string;
}

export default function PersonalGroupDesktop({ personalGroupList, searchKeyword }: PersonalGroupDesktopProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  // 모달 상태 관리
  const { openModal } = useModalStore();
  // 선택한 퍼스널 그룹 상태 관리
  const { selectedItemDetail, setDesktopOpenAccordionId } = usePersonalGroupStore();

  // 소개글 펼치기/접기 상태 관리
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<number>>(new Set());

  // 퍼스널 그룹 가입 신청 mutation
  const joinPersonalGroupMutation = useMutation({
    mutationFn: (personalGroupId: number) => personalGroupAPI.joinPersonalGroup(personalGroupId),
    onSuccess: (data) => {
      console.log("퍼스널 그룹 가입 신청 성공:", data);
      // 성공 시 모달 닫기 또는 성공 메시지 표시
      toast.success("퍼스널 그룹 가입 신청이 완료되었습니다.");

      // 퍼스널 그룹 상세 캐시 데이터 무효화
      queryClient.invalidateQueries({ queryKey: ["personal-group"] });

      // TODO: 성공 처리 로직 추가
    },
    onError: (error) => {
      console.error("퍼스널 그룹 가입 신청 실패:", error);
      toast.error("퍼스널 그룹 가입 신청에 실패했습니다.");
      // TODO: 에러 처리 로직 추가
    },
  });

  // 관리자용 퍼스널그룹 수정 함수
  const handleEditPersonalGroup = () => {
    openModal("personalGroupEdit");
  };

  // 채널로 이동 함수
  const handleChannelButtonClick = () => {
    window.open(selectedItemDetail?.slackChannelId, "_blank");
  };

  // 가입 신청 핸들러
  const handleJoinButtonClick = () => {
    if (selectedItemDetail?.id) {
      console.log("퍼스널 그룹 아이디 : ", selectedItemDetail.id);
      joinPersonalGroupMutation.mutate(selectedItemDetail.id);
      openModal("joinModal");
    }
  };

  // 소개글 펼치기/접기 토글 핸들러
  const handleDescriptionToggle = (itemId: number) => {
    setExpandedDescriptions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  // 아코디언 체인지 핸들러
  const handleAccordionChange = (value: string) => {
    setDesktopOpenAccordionId(value);
  };

  // 테이블 바디 렌더링 함수
  const renderTableBody = () => {
    if (personalGroupList?.items.length === 0) {
      return (
        <div className="text-center py-8 text-semantic-label-alternative">
          {searchKeyword.trim() ? "검색 결과가 없습니다." : "등록된 퍼스널 그룹이 없습니다."}
        </div>
      );
    }

    return personalGroupList?.items.map((item, idx) => {
      const isExpandedDescription = expandedDescriptions.has(idx);
      return (
        <AccordionItem
          key={item.id}
          value={item.id.toString()}
          role="row"
          className={cn("transition-all duration-200 rounded-lg [&[data-state=open]]:border-hy-blue border border-semantic-line-non-opaque-primary bg-white")}>
          {/* 그룹 기본 정보 행 */}
          <AccordionTrigger
            role="grid"
            className="grid grid-cols-[1fr_420px_1fr_1fr_1fr_1fr] label2-medium text-semantic-label-regular items-center px-5 py-[18px] cursor-pointer gap-0 *:not-first:pl-5 *:first:pl-2"
            tabIndex={0}
            chevron={false}>
            {/* 핀 상태 */}
            <div role="cell">{item.id}</div>

            {/* 그룹명 */}
            <div role="cell">{item.title}</div>

            {/* 채널주 */}
            <div role="cell">{item.createdBy}</div>

            {/* 생성일 */}
            <div role="cell">{formatDateToDateFormat(item.createdat)}</div>

            {/* 가입자 수 */}
            <div role="cell">{item.memberCount}</div>

            {/* 조회수 */}
            <div role="cell">{item.viewcount}</div>
          </AccordionTrigger>

          <AccordionContent role="row" aria-label={`${item.title} 그룹 상세 정보`} className="mt-5 px-5 pb-5 whitespace-pre-line">
            <div role="cell">
              {/* 그룹 소개글 */}
              <div className="flex gap-1 justify-between">
                <p className={cn("label2-reading-medium text-semantic-label-regular", isExpandedDescription ? "line-clamp-none" : "line-clamp-3")}>
                  {selectedItemDetail?.description}
                </p>
                {isExpandedDescription ? (
                  <ChevronUpIcon className="self-end shrink-0" width={16} height={16} onClick={() => handleDescriptionToggle(idx)} />
                ) : (
                  <ChevronDownIcon className="self-end shrink-0" width={16} height={16} onClick={() => handleDescriptionToggle(idx)} />
                )}
              </div>

              {/* 태그 */}
              {selectedItemDetail?.personalGroupHashtagDto && (
                <div className="flex gap-[6px] mt-3 mb-5 flex-wrap">
                  {selectedItemDetail.personalGroupHashtagDto.map((tag) => (
                    <div key={tag.id} className="border border-hy-blue text-hy-blue px-[10px] py-1 rounded-full caption1-medium">
                      {tag.name}
                    </div>
                  ))}
                </div>
              )}

              {/* 액션 버튼들 */}
              <div className="mt-[18px] flex flex-col gap-2 justify-self-end lg:flex-row *:lg:w-[120px]">
                {/* 내가 관리자일 때 */}
                {selectedItemDetail?.visibleEditButton && (
                  <Button variant="solid_grey" size="medium" onClick={handleEditPersonalGroup}>
                    수정
                  </Button>
                )}

                {/* 공지 이동 버튼 */}
                {selectedItemDetail?.visibleNoticeButton && (
                  <Button variant="outline" size="medium" onClick={() => router.push(`/personal_group/${selectedItemDetail.id}`)}>
                    공지로 이동
                  </Button>
                )}
                {/* 채널로 이동 버튼 */}
                {selectedItemDetail?.visibleChannelButton && (
                  <Button variant="solid" size="medium" onClick={handleChannelButtonClick}>
                    채널로 이동
                  </Button>
                )}
                {/* 채널 가입 버튼 */}
                {selectedItemDetail?.visibleJoinButton && (
                  <Button variant="solid" size="medium" onClick={handleJoinButtonClick}>
                    가입 신청
                  </Button>
                )}
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      );
    });
  };

  return (
    <>
      <section className="flex flex-col gap-4">
        {/* 개인그룹 목록 테이블 */}
        <article role="table" aria-label="내 개인그룹 목록">
          {/* 테이블 헤더 */}
          <header className="grid grid-cols-[1fr_420px_1fr_1fr_1fr_1fr] bg-semantic-fill-alternative px-5 py-[11px] body1-reading-medium text-semantic-label-neutral rounded-[8px] *:not-first:pl-5">
            <div role="columnheader">No</div>
            <div role="columnheader">그룹명</div>
            <div role="columnheader">채널주</div>
            <div role="columnheader" className="flex items-center gap-2">
              <span>작성일자</span>
              <SortIcon />
            </div>
            <div role="columnheader">가입자수</div>
            <div role="columnheader">조회수</div>
          </header>

          {/* 테이블 본문 */}
          <Accordion
            type="single"
            collapsible
            role="table"
            aria-label="개인그룹 상세 정보"
            className="grid gap-1 mt-2 lg:max-h-[576px] lg:overflow-y-auto"
            onValueChange={handleAccordionChange}>
            {renderTableBody()}
          </Accordion>
        </article>
      </section>
    </>
  );
}
