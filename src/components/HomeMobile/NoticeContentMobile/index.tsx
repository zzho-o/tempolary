import Image from "next/image";
import { formatDateTimeToDate } from "@/common/utils";
import { useRouter } from "next/navigation";

type ContentType = {
  title: string;
  tag: string;
  author: string;
  roleName: string;
  date: string;
  view: number;
  id: number;
};
const NoticeContentMobile = ({
  title,
  tag,
  author,
  roleName,
  date,
  view,
  id,
}: ContentType) => {
  const router = useRouter();
  return (
    <div className="flex flex-col w-full px-[16px] pt-[16px] pb-[20px] justify-center items-start rounded-[8px] border border-line-non-opaque-primary shadow-[4px_6px_18px_rgba(0,0,0,0.06)]"
      onClick={() => {
        router.push(`/notice/${id}`);
      }}
    >
      <div className="w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap body1-reading-medium truncate">
        <span className="truncate">{title}</span>
      </div>

      <div className="flex mt-[4px] w-full">
        <div className="flex px-[8px] py-[2px] justify-center items-center border border-hy-gray text-hy-blue caption1-medium mr-2 truncate">
          {tag}
        </div>
        <div className="overflow-hidden flex items-center text-ellipsis text-semantic-label-alternative caption1-medium truncate">
          <span>{author} {roleName}</span>
          <span className="mx-[6px]">·</span>
          <span>{formatDateTimeToDate(date)}</span>
          <span className="mx-[6px]">·</span>
          <div className="flex items-center">
            <Image
              src="/eye.svg"
              alt="eye"
              width={18}
              height={18}
              className="w-[18px] h-[18px] flex items-center justify-center"
              draggable={false}
            />
          </div>
          <span className="mx-[3px]">{view}</span>
        </div>
      </div>
    </div>
  );
};

export default NoticeContentMobile;
