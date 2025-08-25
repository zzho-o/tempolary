"use client";

import React, { useRef, useState } from 'react';
import CommonBreadcrumb from '@/components/CommonBreadcrumb';
import { LxpPagination } from '@/components/customUi/lxpPagination';
import { popupApi, PopupResDto, PopupSearchReqDto } from '@/api/popup';
import { LxpTable, MobileBottomFloating, TableHeaderType } from '@/components';
import { useQuery } from '@tanstack/react-query';
import { PaginationResDto } from '@/api/dto';
import { formatDateTimeToDate } from '@/common/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { SortOrder } from '@/api/dto/common';
import { PageLayout } from '@/components/layout';

const PopupPage = () => {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const keywordRef = useRef<string | undefined>(undefined);
  const [searchParams, setSearchParams] = useState<PopupSearchReqDto>({
    keyword: undefined,
  });

  const { data: popupData } = useQuery<PaginationResDto<PopupResDto>>({
    queryKey: ['popup', searchParams, page],
    queryFn: () => popupApi.getPopup({
      limit: 10,
      page: page,
      keyword: searchParams.keyword,
      sortType: searchParams.sortType,
      sortOrder: searchParams.sortOrder,
    }),
    select: (data) => {
      return ({
        ...data,
        items: data.items.map((item: PopupResDto) => ({
          ...item,
          createdAt: formatDateTimeToDate(item.createdAt),
          isUsed: item.isUsed ? '사용' : '미사용',
        })),
      })
    },
    placeholderData: (previousData) => previousData,
  });

  const breadcrumbItems = [
    { label: '관리', href: '/management' },
    { label: '팝업관리', isCurrentPage: true },
  ];

  const handleSearch = () => {
    // 검색 파라미터 업데이트
    setSearchParams({
      keyword: keywordRef.current,
    });
    setPage(1); // 검색 시 첫 페이지로 이동
    // refetchUser는 searchParams가 변경되면 자동으로 실행됨
  };

  const tableHeaders: TableHeaderType[] = [
    { label: 'NO', key: 'id', width: 100 },
    { label: '제목', key: 'title' },
    {
      label: '작성일자', key: 'createdAt', sortable: true, width: 200,
      onSort: () => {
        setSearchParams(prev => ({
          ...prev,
          sortType: "CREATED_AT",
          sortOrder: prev.sortOrder === SortOrder.DESC ? SortOrder.ASC : SortOrder.DESC,
        }));
      }
    },
    { label: '사용여부', key: 'isUsed', width: 100 },
  ];

  const TotalCount = ({ className }: { className?: string }) => {
    return (
      <div className={`heading2-medium ${className}`}>
        전체
        <span className="ml-[8px] text-hy-blue">
          {popupData?.meta.totalItems || 0}
        </span>
        건
      </div>
    )
  }

  return (
    <PageLayout>
      {/* 브레드크럼 네비게이션 */}
      <div className="flex justify-start items-center mb-[24px]">
        <CommonBreadcrumb items={breadcrumbItems} />
        <TotalCount className="lg:hidden ml-[12px]" />
      </div>

      {/* 검색섹션 */}
      <div className="flex justify-between items-center mb-[20px]">
        <TotalCount className="hidden lg:block" />
        <div className="flex items-center gap-[8px] w-full lg:w-auto">
          <Button
            variant="solid"
            className="mr-[12px] hidden lg:block"
            onClick={() => {
              router.push('/management/popup/create');
            }}>새글 등록
          </Button>

          <Input className="lg:w-[260px]" placeholder='검색어를 입력해주세요.' onChange={(e) => {
            keywordRef.current = e.target.value;
          }} />
          <Button variant="icon" size="icon" onClick={handleSearch}>
            <Image src="/search_icon.svg" alt="search" width={18} height={18} />
          </Button>
        </div>
      </div>



      {/* 사용자 데이터 테이블 */}
      <div >
        <LxpTable headers={tableHeaders} data={popupData?.items || []} onRowClick={(row) => {
          router.push(`/management/popup/${row.id}`);
        }} />
        <div className="flex justify-center items-center">
          <LxpPagination className="flex-1" setPage={setPage} totalPages={popupData?.meta.totalPages || 1} page={page} />
        </div>
      </div>

      {/* 모바일 페이지 하단 버튼 */}
      <MobileBottomFloating>
        <Button variant="hy"
          className="w-full bg-hy-blue-gray text-hy-blue"
          onClick={() => {
            router.push('/management/popup/create');
          }}>
          Create
        </Button>
      </MobileBottomFloating>
    </PageLayout>
  );
};

export default PopupPage;