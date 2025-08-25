"use client";

import React, { useCallback, useRef, useState } from "react";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LxpPaginationSelect, LxpSelect, LxpTable, TableHeaderType } from "@/components";
import { useQuery } from "@tanstack/react-query";
import { apiRole } from "@/api/auth/roleApi";
import { userApi, UserSearchReqDto, UserResDto } from "@/api/user";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import type { PaginationResDto } from "@/api/dto";
import { AddUserModal } from "./modal/addUserModal";
import { toast } from "sonner";
import { EditUserModal } from "./modal/editUserModal";
import { PageLayout } from "@/components/layout";
import { SortOrder } from "@/api/dto/common";

const registerTypeOptions = [
  { label: "전체", value: "ALL" },
  { label: "일반회원", value: "GENERAL" },
  { label: "통합회원", value: "HAKSA" },
];

const UserPage = () => {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const roleRef = useRef<string | undefined>(undefined);
  const registerTypeRef = useRef<string | undefined>(undefined);
  const keywordRef = useRef<string | undefined>(undefined);
  const fileRef = useRef<HTMLInputElement>(null);
  // 실제 검색에 사용되는 상태들
  const [searchParams, setSearchParams] = useState<UserSearchReqDto>({
    keyword: undefined,
    registerType: undefined,
    role: undefined,
    sortOrder: undefined,
    sortType: undefined,
  });

  // role data
  const { data: roleData } = useQuery({
    queryKey: ["roles"],
    queryFn: () => apiRole.getRole(),
    select: (data) => {
      const roleList = data.map((role) => ({
        label: role.name,
        value: role.id,
      }));
      roleList.unshift({ label: "전체", value: "ALL" });
      return roleList;
    },
  });

  // user data
  const { data: userData } = useQuery<PaginationResDto<UserResDto>>({
    queryKey: [
      "user",
      searchParams.keyword,
      searchParams.registerType,
      searchParams.role,
      searchParams.sortOrder,
      searchParams.sortType,
      pageSize,
      page,
    ],
    queryFn: () =>
      userApi.getUser(
        pageSize,
        page,
        searchParams.keyword,
        searchParams.registerType,
        searchParams.role,
        searchParams.sortOrder,
        searchParams.sortType
      ),
    select: (data) => {
      return ({
        ...data,
        items: data.items.map((item: UserResDto) => ({
          ...item,
        })),
      })
    },
    placeholderData: (previousData) => previousData, // 이전 데이터를 유지하여 데이터 로딩 중에 이전 데이터를 표시
  });

  const breadcrumbItems = [
    { label: "관리", href: "/management" },
    { label: "사용자관리", isCurrentPage: true },
  ];

  const handleSearch = () => {
    // 검색 파라미터 업데이트
    setSearchParams({
      keyword: keywordRef.current,
      registerType: registerTypeRef.current,
      role: roleRef.current,
    });
    setPage(1); // 검색 시 첫 페이지로 이동
    // refetchUser는 searchParams가 변경되면 자동으로 실행됨
  };

  const handleBulkAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 일괄 추가 로직
    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      userApi
        .addUserBulk(formData)
        .then((res) => {
          if (!res.success) {
            toast.error(res.message);
          } else {
            toast.success("일괄 추가가 완료되었습니다.");
          }
        })
        .catch((error) => {
          toast.error(`일괄 추가에 실패했습니다. ${error}`);
        })
        .finally(() => {
          e.target.value = "";
        });
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleSampleDownload = () => {
    userApi
      .downloadSampleExcel()
      .then((res) => {
        const url = window.URL.createObjectURL(res);
        const a = document.createElement("a");
        a.href = url;
        a.download = "sample.xlsx";
        a.click();
        window.URL.revokeObjectURL(url); // 메모리 누수 방지
      })
      .catch((error) => {
        toast.error("샘플 파일 다운로드에 실패했습니다.");
        console.error(error);
      });
  };

  // 페이지 수 변경 핸들러
  const handlePageSizeChange = (value: string) => {
    setPageSize(+value);
    setPage(1);
  };

  const TotalCount = useCallback(() => {
    return (
      <div className="heading2-medium">
        총
        <span className="ml-[8px] text-hy-blue">
          {userData?.meta.totalItems || 0}
        </span>
        명
      </div>
    )
  }, [userData]);

  const ActionButtons = useCallback(() => {
    const handleSingleAdd = () => {
      setIsOpen(true);
    };
    return (
      <div className="flex justify-between items-center flex-1">
        <div className="flex items-center gap-[10px]">
          <Button variant="outline" onClick={handleSingleAdd} size="medium">
            단건 추가
          </Button>
          <Button
            variant="outline"
            onClick={() => fileRef.current?.click()}
            size="medium"
          >
            일괄 추가
          </Button>
          <Button
            variant="outline"
            onClick={handleSampleDownload}
            size="medium"
          >
            샘플 다운로드
          </Button>
        </div>
      </div>
    )
  }, [handleSampleDownload, setIsOpen]);

  const tableHeaders: TableHeaderType[] = [
    { label: '아이디', key: 'userId' },
    {
      label: '이름', key: 'userName', sortable: true, width: 200,
      onSort: () => {
        setSearchParams(prev => ({
          ...prev,
          sortType: "USER_NAME",
          sortOrder: prev.sortOrder === SortOrder.DESC ? SortOrder.ASC : SortOrder.DESC,
        }));
      }
    },
    { label: '이메일', key: 'email' },
    { label: '가입 유형', key: 'registerType' },
    { label: '역할', key: 'role' },
    { label: '소속', key: 'organizationName' },
    { label: '학과', key: 'department' },
  ];

  return (
    <PageLayout>
      {/* 브레드크럼 네비게이션 */}
      <div className="flex justify-start items-center mb-[24px] gap-[28px]">
        <CommonBreadcrumb items={breadcrumbItems} />
        <div className="hidden lg:block">
          <TotalCount />
        </div>
      </div>

      {/* 검색 필터 섹션 */}
      <div className="mb-[20px]">
        <div className="flex flex-col gap-[8px]">
          {/* 통합조회 검색 및 필터 */}
          <div className="flex gap-[20px] mt-[10px] flex-col lg:flex-row lg:items-end">
            <div className="flex-1">
              <label className="block text-[#171719] label1-normal-bold mb-[8px]">
                통합조회
              </label>
              <Input
                placeholder="제목을 입력해주세요"
                onChange={(e) => {
                  keywordRef.current = e.target.value;
                }}
                className="w-full h-[40px] px-[14px] py-[8px] border border-[rgba(219,220,223,0.52)] rounded-[8px] bg-white text-[13px] font-pretendard placeholder:text-[rgba(70,71,76,0.36)]"
              />
            </div>
            <div className="flex-1">
              <label className="block text-[#171719] label1-normal-bold mb-[8px]">
                가입유형
              </label>
              <LxpSelect
                placeholder="구분선택"
                options={registerTypeOptions}
                onChange={(value) => {
                  registerTypeRef.current = value;
                }}
                className="w-full h-[40px] px-[14px] py-[8px] border border-[rgba(219,220,223,0.52)] rounded-[8px] bg-white"
              />
            </div>

            <div className="flex-1">
              <label className="block text-[#171719] label1-normal-bold mb-[8px]">
                역할
              </label>
              <LxpSelect
                placeholder="역할선택"
                options={roleData}
                onChange={(value) => {
                  roleRef.current = value;
                }}
                className="w-full h-[40px] px-[14px] py-[8px] border border-[rgba(219,220,223,0.52)] rounded-[8px] bg-white"
              />
            </div>

            <Button
              onClick={handleSearch}
              variant="solid"
              className="w-full lg:w-[120px] h-[40px]"
            >
              상세조회
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-[12px] mt-[34px] lg:hidden">
          <TotalCount />
          <ActionButtons />
        </div>
      </div>

      {/* 사용자 데이터 테이블 */}
      <div>
        <LxpTable headers={tableHeaders} data={userData?.items || []}
          onRowClick={(row) => {
            const id = row.id as unknown;
            setUserId(typeof id === "string" ? id : undefined);
            setIsEditModalOpen(true);
          }}
        />
        <div className="justify-center items-center hidden lg:flex">
          {/* 액션 버튼 섹션 */}
          <ActionButtons />
          <LxpPagination
            className="flex-1"
            setPage={setPage}
            totalPages={userData?.meta.totalPages || 1}
            page={page}
          />
          <LxpPaginationSelect
            onChange={handlePageSizeChange}
            className="flex-1"
          />
        </div>
      </div>
      <AddUserModal isOpen={isOpen} setIsOpen={setIsOpen} />
      <EditUserModal
        isOpen={isEditModalOpen}
        setIsOpen={setIsEditModalOpen}
        userId={userId || ""}
        userData={
          userData?.items.find((user) => user.id === userId) || {
            id: "",
            userId: "",
            userName: "",
            userEname: "",
            email: "",
            registerType: "",
            role: "",
            organizationName: "",
            department: "",
          }
        }
      />
      <input
        type="file"
        ref={fileRef}
        className="hidden"
        accept=".xlsx"
        onChange={handleBulkAdd}
      />
    </PageLayout>
  );
};

export default UserPage;
