import { formatDateTimeToDate } from "@/common/utils";
import Image from "next/image";
import { NoticeResDto } from "@/api/notice/dto/notice.dto";
import { useRouter } from "next/navigation";

const NoticeContent = ({ title, categoryName, createdBy, roleName, createdAt, viewCount, id }: NoticeResDto) => {
  const router = useRouter();
  return (
    <div className="mb-2 hover:bg-semantic-fill-normal py-2 px-[24px] box-border cursor-pointer group">
      <div className="text-[#292A2D] body1-reading-medium h-full text-ellipsis overflow-hidden"
        onClick={() => {
          router.push(`/notice/${id}`);
        }}
      >
        <span className="text-ellipsis overflow-hidden whitespace-nowrap group-hover:text-hy-blue">{title}</span>
      </div>
      <div className="flex mt-1 h-full">
        <div className="flex items-center justify-center px-[8px] py-[2px] gap-[10px] border border-[#E3E9F2] text-hy-blue caption1-medium ">
          {categoryName}
        </div>
        <div className="mr-[10px]" />
        <div className=" flex itmes-center label1-reading-medium text-semantic-label-alternative">
          <span>{createdBy} {roleName}</span>
          <span className="mx-[8px]">·</span>
          <span>{formatDateTimeToDate(createdAt)}</span>
          <span className="mx-[8px]">·</span>
          <div className="flex items-center">
            <Image
              src="/eye.svg"
              alt="eye"
              width={18}
              height={18}
              className="w-[18px] h-[18px] flex items-center justify-center mr-[4px]"
              draggable={false}
            />
          </div>
          <span>{viewCount}</span>
        </div>
      </div>
    </div>
  );
};

export default NoticeContent;
