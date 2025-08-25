"use client";

import { personalGroupAPI } from "@/api/personal_group/api";
import PersonalGroupDesktop from "./PersonalGroupDesktop";
import PersonalGroupMobile from "./PersonalGroupMobile";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import PersonalGroupEditModal from "../Modal/EditPersonalGroupModal";
import JoinModal from "../Modal/JoinModal";
import { usePersonalGroupStore } from "stores/usePersonalGroupStore";
import DeletePersonalGroupModal from "../Modal/EditPersonalGroupModal/DeletePersonalGroupModal";

interface PersonalGroupProps {
  searchKeyword: string;
  activeTab: "notice" | "my" | "public";
}

export default function PersonalGroup({ searchKeyword, activeTab }: PersonalGroupProps) {
  // 화면 상태 관리
  const [isMobileScreen, setIsMobileScreen] = useState<boolean>(false);
  // 선택된 아이템 상태 관리
  const { mobileOpenAccordionId, desktopOpenAccordionId, setSelectedItemDetail } = usePersonalGroupStore();

  // 내 퍼스널 그룹 목록 조회 (탭에 따라 조회 조건 변경)
  const [page, setPage] = useState(1);
  const PERSONAL_GROUP_LIMIT = 10;
  const {
    data: personalGroupList,
    isLoading: isPersonalGroupListLoading,
    isError: isPersonalGroupListError,
  } = useQuery({
    queryKey: ["personal-groups", page, searchKeyword, activeTab],
    queryFn: () => personalGroupAPI.getPersonalGroups(page, PERSONAL_GROUP_LIMIT, searchKeyword || undefined, activeTab === "my" ? true : false),
  });

  // 퍼스널 그룹 상세 조회
  const { data: personalGroupDetail } = useQuery({
    queryKey: ["personal-groups", mobileOpenAccordionId, desktopOpenAccordionId],
    queryFn: () => {
      // 현재 화면 상태에 따라 선택된 아이템 아이디 선택
      const selectedItemId = isMobileScreen ? mobileOpenAccordionId : desktopOpenAccordionId;
      return personalGroupAPI.getPersonalGroupDetail(selectedItemId);
    },
    enabled: !!mobileOpenAccordionId || !!desktopOpenAccordionId,
  });

  // 조회 성공시 상세 데이터 store에 저장
  useEffect(() => {
    if (personalGroupDetail) {
      setSelectedItemDetail(personalGroupDetail);
    }
  }, [personalGroupDetail, mobileOpenAccordionId, desktopOpenAccordionId, setSelectedItemDetail]);

  // 초기 화면 상태 설정 및 화면 크기 변경 감지
  useEffect(() => {
    // 초기 화면 상태 설정
    const setInitialScreenState = () => {
      const isMobile = window.innerWidth < 1024;
      setIsMobileScreen(isMobile);
    };

    // 컴포넌트 마운트 시 초기 상태 설정
    setInitialScreenState();

    // 화면 크기 변경 감지
    const handleResize = () => {
      const isMobile = window.innerWidth < 1024;
      if (isMobile !== isMobileScreen) {
        setIsMobileScreen(isMobile);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileScreen]);

  // 목록 로딩 상태 관리
  if (isPersonalGroupListLoading) {
    return (
      <section className="flex justify-center items-center h-full pt-20">
        <div className="animate-spin w-8 h-8 border-4 border-hy-blue/80 border-t-transparent rounded-full"></div>
      </section>
    );
  }
  // 목록 에러 상태 관리
  if (isPersonalGroupListError) {
    return (
      <div className="flex justify-center items-center h-full pt-20 text-center text-semantic-label-neutral">
        알 수 없는 에러가 발생했습니다. <br />
        잠시 후 다시 시도해주세요.
      </div>
    );
  }

  return (
    <section>
      <div className="lg:hidden">
        <PersonalGroupMobile personalGroupList={personalGroupList} searchKeyword={searchKeyword} />
      </div>
      <div className="hidden lg:block">
        <PersonalGroupDesktop personalGroupList={personalGroupList} searchKeyword={searchKeyword} />
      </div>

      <div className="justify-center items-center mb-13 lg:mb-0 mt-7 lg:mt-10 flex">
        <LxpPagination
          className="flex-1"
          setPage={setPage}
          totalPages={personalGroupList?.meta.totalPages || 1}
          page={personalGroupList?.meta.currentPage || 1}
        />
      </div>

      {/* 가입신청모달*/}
      <JoinModal />
      {/* 퍼스널 그룹 수정 모달 */}
      <PersonalGroupEditModal />
      {/* 퍼스널 그룹 삭제 모달 */}
      <DeletePersonalGroupModal />
    </section>
  );
}
