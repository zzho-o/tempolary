"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { NoticeResDto } from "@/api/notice/dto/notice.dto";
import { formatDateTimeToDate } from "@/common/utils";

interface NoticeCardProps {
  noticeData: NoticeResDto[] | undefined;
  isPending: boolean;
}

export const NoticeCard = ({ noticeData, isPending }: NoticeCardProps) => {
  const router = useRouter();

  return (
    <div className={`flex flex-col gap-2 ${isPending ? "opacity-50" : ""}`}>
      {noticeData?.map((notice, idx) => (
        <div
          key={idx}
          className={`relative border border-line-non-opaque-primary rounded-[8px] p-4 pb-5 cursor-pointer bg-white ${notice.pinned ? "border-hy-blue" : ""}`}
          onClick={() => {
            router.push(`/notice/${notice.id}`);
          }}
        >
            {notice.pinned && (
              <div className="absolute top-[-6px] left-[-6px]">
                <Image
                  src="/notice_pinned_icon.svg"
                  alt="notice_pinned_icon"
                  width={26}
                  height={26}
                />
              </div>
            )}
          <div className="flex items-start mb-[4px]">
            <h3 className="body1-reading-medium truncate">
              {notice.title}
            </h3>
          </div>

          {/* 카테고리, 작성자, 날짜, 조회수 */}
          <div className="flex items-center justify-start caption1-medium text-semantic-label-alternative gap-[6px]">
              <div className="flex items-center justify-center px-[8px] py-[2px] mr-[2px] border border-[#E3E9F2] text-hy-blue">
                {notice.categoryName}
              </div>
              {/* 작성자 */}
              <span>{notice.createdBy} {notice.roleName}</span>
              <span>·</span>
              {/* 날짜 */}
              <span>{formatDateTimeToDate(notice.createdAt)}</span>
              <span>·</span>
              {/* 조회수 */}
              <div className="flex items-center gap-[4px]">
                <Image
                  src="/eye.svg"
                  alt="view"
                  width={12}
                  height={12}
                />
                <span>{notice.viewCount}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}; 