"use client";

import { PaginationResDto } from "@/api/dto";
import { PersonalGroupListDto } from "@/api/personal_group/dto/personal_group.dto";
import { personalGroupAPI } from "@/api/personal_group/api";
import { BlackEyeIcon, CrownIcon, PersonIcon } from "@/common/icons";
import { formatDateToDateFormat } from "@/common/utils";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useModalStore } from "@/stores/useStore";
import { usePersonalGroupStore } from "stores/usePersonalGroupStore";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

interface PersonalGroupMobileProps {
  personalGroupList?: PaginationResDto<PersonalGroupListDto>;
  searchKeyword: string;
}

export default function PersonalGroupMobile({ personalGroupList, searchKeyword }: PersonalGroupMobileProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  // 모달 상태 관리
  const { openModal } = useModalStore();

  // 선택한 퍼스널 그룹 상태 관리
  const { selectedItemDetail, setMobileOpenAccordionId } = usePersonalGroupStore();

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

  // 아코디언 체인지 핸들러
  const handleAccordionChange = (value: string) => {
    setMobileOpenAccordionId(value);
  };

  // 채널로 이동 핸들러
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

  // 내 퍼스널 그룹 리스트 카드 렌더링
  const renderPersonalGroupList = () => {
    if (personalGroupList?.items.length === 0) {
      return (
        <div className="text-center py-8 text-semantic-label-alternative">
          {searchKeyword.trim() ? "검색 결과가 없습니다." : "등록된 퍼스널 그룹이 없습니다."}
        </div>
      );
    }
    return personalGroupList?.items.map((item) => {
      return (
        <AccordionItem
          key={item.id}
          value={item.id.toString()}
          className="p-4 border border-semantic-line-non-opaque-primary rounded-[8px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] [&[data-state=open]]:border-hy-blue">
          {/* 트리거 영역 */}
          <AccordionTrigger chevron={false} className="py-0">
            <div className="flex-1">
              <h3 className="headline1-bold text-semantic-label-regular mb-[6px]">{item.title}</h3>
              <div className="flex gap-[10px] mb-4">
                <span className="label2-medium text-semantic-label-neutral">{formatDateToDateFormat(item.createdat)}</span>
              </div>
              <div className="flex gap-[10px] *:flex *:items-center *:gap-1">
                <div>
                  <CrownIcon />
                  <span className="label2-medium text-semantic-label-neutral">{item.createdBy}</span>
                </div>
                <div>
                  <PersonIcon />
                  <span className="label2-medium text-semantic-label-neutral">{item.memberCount}</span>
                </div>
                <div className="ml-auto">
                  <BlackEyeIcon />
                  <span className="caption1-medium text-semantic-label-assistive">{item.viewcount}</span>
                </div>
              </div>
            </div>
          </AccordionTrigger>

          {/* 확장 영역 */}
          <AccordionContent>
            <div className="mt-4">
              {/* 그룹 소개글 */}
              <p className="label1-reading-medium text-semantic-label-regular line-clamp-3">{selectedItemDetail?.description}</p>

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
              <div className="mt-5 flex flex-col gap-2 justify-end">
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
                {selectedItemDetail?.visibleInProgressButton && (
                  <Button variant="solid" size="medium" disabled>
                    승인 대기 중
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
    <section>
      <Accordion type="single" collapsible className="flex flex-col gap-2" onValueChange={handleAccordionChange}>
        {renderPersonalGroupList()}
      </Accordion>
    </section>
  );
}
