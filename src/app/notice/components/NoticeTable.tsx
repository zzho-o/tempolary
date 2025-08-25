"use client";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { NoticeResDto } from "@/api/notice/dto/notice.dto";
import { FileIcon } from "@/common/icons";
import { formatDateTimeToDateAndTime } from "@/common/utils";

interface NoticeTableProps {
  noticeData: NoticeResDto[] | undefined;
  isPending: boolean;
  page: number;
}

export const NoticeTable = ({ noticeData, isPending, page }: NoticeTableProps) => {
  const router = useRouter();

  return (
    <Table className="bg-transparent border-[1px] border-[rgba(219,220,223,0.52)] mb-[16px] w-full">
      <TableHeader>
        <TableRow className="border-b border-[rgba(219,220,223,0.52)] h-[60px]">
          <TableHead className="w-[80px] text-center">NO</TableHead>
          <TableHead className="w-[120px] text-center">Category</TableHead>
          <TableHead className="w-[570px] text-center">Title</TableHead>
          <TableHead className="w-[85px] text-center">작성자</TableHead>
          <TableHead className="w-[90px] text-center">Attachment</TableHead>
          <TableHead className="w-[240px] text-center">
            <div className="flex items-center justify-center">
              <span>Creation date</span>
              <Button variant="ghost" size="icon" onClick={() => { }}>
                <Image
                  src="/sort_icon.svg"
                  alt="sort"
                  width={20}
                  height={20}
                />
              </Button>
            </div>
          </TableHead>
          <TableHead className="w-[85px] text-center">View</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody className={isPending ? "opacity-50" : ""}>
        {noticeData?.map((notice, idx) => (
          <TableRow
            key={idx}
            className="cursor-pointer"
            onClick={() => {
              router.push(`/notice/${notice.id}`);
            }}
          >
            <TableCell className="text-center h-[60px]">
              {notice.pinned ? (
                <div className="flex justify-center">
                  <Image
                    src="/notice_pinned_icon.svg"
                    alt="notice_pinned_icon"
                    width={20}
                    height={20}
                  />
                </div>
              ) : (
                (noticeData?.length || 0) - ((page - 1) * 10) - idx
              )}
            </TableCell>
            <TableCell className="text-center h-[60px]">
              {notice.categoryName}
            </TableCell>
            <TableCell className="text-center h-[60px] max-w-[300px] truncate">
              {notice.title}
            </TableCell>
            <TableCell className="text-center h-[60px]">
              {notice.createdBy} {notice.roleName}
            </TableCell>
            <TableCell className="text-center h-[60px] flex justify-center items-center">
              {notice.hasFile ? <FileIcon /> : null}
            </TableCell>
            <TableCell className="text-center h-[60px]">
              {formatDateTimeToDateAndTime(notice.createdAt)}
            </TableCell>
            <TableCell className="text-center h-[60px]">
              {notice.viewCount}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}; 