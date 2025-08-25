"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import { formatDateTimeToDate } from "@/common/utils";

type PersonalGroupItem = {
  id: number;
  title: string;
  createdat: string;
  viewcount: number;
  createdBy: string;
  memberCount: string;
};

const PersonalGroup = () => {
  const [dynamicData, setDynamicData] = useState<PersonalGroupItem[]>([]);
  const [page, setPage] = useState(1);

  const { data: personalGroups } = useQuery({
    queryKey: ["personal-groups-dashboard", page, 4],
    queryFn: () => personalGroupAPI.getPersonalGroups(page, 4),
    placeholderData: (prev) => prev,
  });

  console.log(personalGroups);

  useEffect(() => {
    setDynamicData([]);
  }, []);

  useEffect(() => {
    if (personalGroups) {
      setDynamicData(prev => [...prev, ...(personalGroups.items as unknown as PersonalGroupItem[])]);
    }
  }, [personalGroups]);
  
  const hasMoreCards = personalGroups?.meta.totalPages && personalGroups.meta.totalPages > page;
  
  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  const router = useRouter();
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center heading1-bold cursor-pointer" onClick={() => router.push("/personal_group")}>
          <Image
            src="/personal_group_home.svg"
            alt="personal_group_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px]" />
          <span>Personal Group</span>
          <div className="ml-[20px]" />
          {/* <Button variant="solid_secondary" size="small">
            Create
          </Button> */}
        </div>
        <div className="flex items-center gap-[6px] text-hy-blue label1-reading-medium underline cursor-pointer" onClick={() => router.push("/personal_group")}>
          <span>GO TO</span>
        </div>
      </div>
      <div className="mt-[20px]" />

      <div className="flex flex-col gap-[4px]">
        <div className="flex w-full rounded-[8px] h-[40px] justify-center items-center bg-semantic-fill-alternative body1-reading-medium text-semantic-label-neutral">
          <div className="flex-150 px-[20px]"> 
            <span>유형</span>
          </div>
          <div className="flex-310 px-4">
            <span>그룹명</span>
          </div>
          <div className="flex-160 px-4">
            <span>채널주</span>
          </div>
          <div className="flex-240 px-1">
            <span>작성일자</span>
          </div>
          <div className="flex-150 px-4">
            <span>가입자수</span>
          </div>
          <div className="flex-140 px-4">
            <span>조회수</span>
          </div>
        </div>
        {dynamicData.map((item, idx) => (
          <div
            key={idx}
            className="flex w-full rounded-[8px] h-[54px] justify-center items-center border boder-[1px] border-line-non-opaque-primary label1-normal-medium"
          >
            <div className="flex-150 px-[20px] truncate">
              <span>{idx + 1}</span>  
            </div>
            <div className="flex-310 px-4 truncate">
              <span>{item.title}</span>
            </div>
            <div className="flex-160 px-4 truncate">
              <span>{item.createdBy}</span>
            </div>
            <div className="flex-240 px-1 truncate">
              <span>{formatDateTimeToDate(item.createdat)}</span>
            </div>
            <div className="flex-150 px-4 truncate">
              <span>{item.memberCount}</span>
            </div>
            <div className="flex-140 px-4 truncate">
              <span>{item.viewcount}</span>
            </div>
          </div>
        ))}
      </div>

      {hasMoreCards && (
        <div className="flex justify-center mt-4 w-full">
          <div 
            onClick={handleLoadMore}
            className="px-[16px] justify-center cursor-pointer label1-reading-medium flex items-center gap-[8px] w-full py-[7px]"
          >
            Load more
            <Image src="/arrow_down.svg" alt="arrow_down" width={12} height={6} draggable={false} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalGroup;
