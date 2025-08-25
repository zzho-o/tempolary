"use client";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import Margin from "@/components/Margin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useRouter } from "next/navigation";
import { PersonalGroupNotice } from "@/app/personal_group/components/PersonalGroupNotice";
import { useEffect, useState } from "react";
import { useModalStore } from "@/stores/useStore";
import NewPersonalGroupModal from "./components/Modal/NewPersonalGroupModal";
import { PageLayout } from "@/components/layout";
import ActionButton from "@/components/ActionButton/ActionButton";
import { SearchIcon } from "@/common/icons";
import PersonalGroup from "./components/PersonalGroup/PersonalGroup";
import { useDebounce } from "@/hooks/useDebounce";

const breadcrumbItems = [{ label: "퍼스널 그룹", isCurrentPage: true }];

export default function PersonalGroupPage() {
  const { openModal } = useModalStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"notice" | "my" | "public">("notice");
  const [searchKeyword, setSearchKeyword] = useState("");

  // 탭 변경될 때마다 검색어 초기화
  useEffect(() => {
    setSearchKeyword("");
  }, [activeTab]);

  // 디바운스 적용 (500ms 후에 검색 실행)
  const debouncedSearchKeyword = useDebounce(searchKeyword, 500);

  // 퍼스널 그룹 생성 함수
  const handleCreate = () => {
    if (activeTab === "notice") {
      router.push("/personal_group/new-notice");
    } else if (activeTab === "my") {
      openModal("createPersonalGroup");
      // 마이 퍼스널 그룹 생성
    } else if (activeTab === "public") {
      openModal("createPersonalGroup");
      // 공개 퍼스널 그룹 생성
    }
  };

  // 탭 렌더링 함수
  const renderTab = () => {
    if (activeTab === "notice") {
      return <PersonalGroupNotice searchKeyword={debouncedSearchKeyword} />;
    } else {
      return <PersonalGroup searchKeyword={debouncedSearchKeyword} activeTab={activeTab} />;
    }
  };

  return (
    <PageLayout>
      <NewPersonalGroupModal />
      <CommonBreadcrumb items={breadcrumbItems} />
      <Margin H={40} />
      <div className="flex flex-col gap-5 lg:flex-row items-center justify-between mb-5 lg:mb-4">
        {/* 탭 */}
        <section className="flex items-center justify-between w-full lg:gap-[10px] lg:justify-normal">
          <Button
            variant="ghost"
            onClick={() => setActiveTab("notice")}
            size="default"
            className={cn(
              "px-[6px] lg:px-3",
              activeTab === "notice"
                ? "body1-reading-bold lg:headline2-bold text-hy-blue hover:text-hy-blue"
                : "body1-reading-medium text-semantic-label-assistive",
            )}>
            공지사항
          </Button>
          <div className="w-[1px] h-[12px] bg-semantic-label-assistive" />
          <Button
            variant="ghost"
            onClick={() => setActiveTab("my")}
            size="default"
            className={cn(
              "px-[6px] lg:px-3",
              activeTab === "my" ? "body1-reading-bold lg:headline2-bold text-hy-blue" : "body1-reading-medium text-semantic-label-assistive",
            )}>
            마이 퍼스널 그룹
          </Button>
          <div className="w-[1px] h-[12px] bg-semantic-label-assistive" />
          <Button
            variant="ghost"
            onClick={() => setActiveTab("public")}
            size="default"
            className={cn(
              "px-[6px] lg:px-3",
              activeTab === "public" ? "body1-reading-bold lg:headline2-bold text-hy-blue" : "body1-reading-medium text-semantic-label-assistive",
            )}>
            공개 퍼스널 그룹
          </Button>
        </section>
        {/* 검색 섹션 */}
        <section className="flex items-center justify-between w-full lg:mb-0 lg:w-fit">
          {activeTab !== "notice" && (
            <div className="fixed bottom-0 left-0 right-0 bg-white px-[18px] py-[11px] flex justify-center items-center shadow-[0_-4px_6px_0_rgba(0,0,0,0.1)] rounded-t-[8px] lg:relative lg:p-0  lg:shadow-none">
              <Button
                variant="solid"
                size="medium"
                className="flex-1 body2-normal-bold bg-hy-blue-gray hover:bg-hy-blue-gray/90 text-hy-blue mr-5"
                onClick={handleCreate}>
                Create
              </Button>
            </div>
          )}
          <div className="flex gap-2 flex-1 items-center">
            <Input
              placeholder="Please enter your search term"
              className="flex-1 lg:flex-none lg:w-[260px] h-[40px] placeholder:label2-regular placeholder:text-semantic-label-assistive"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />

            <ActionButton onClick={() => setSearchKeyword(searchKeyword)}>
              <SearchIcon />
            </ActionButton>
          </div>
        </section>
      </div>

      {/* 탭 렌더링 */}
      {renderTab()}
    </PageLayout>
  );
}
