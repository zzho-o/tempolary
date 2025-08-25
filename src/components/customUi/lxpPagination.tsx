import {
  Pagination,
  PaginationContent,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

interface LxpPaginationProps {
  className?: string;
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
}

export function LxpPagination({
  className,
  page,
  setPage,
  totalPages,
}: LxpPaginationProps) {
  const startPage = Math.max(1, page - 5);
  const endPage = Math.min(totalPages, page + 4);

  return (
    <Pagination className={cn("flex items-center", className)}>
      <PaginationContent>
        <PaginationItem>
          <PaginationFirst
            disabled={page === 1}
            onClick={() => page > 1 && setPage(1)}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationPrevious
            disabled={page === 1}
            onClick={() => page > 1 && setPage(page - 1)}
          />
        </PaginationItem>
        {/* 최대 10개의 페이지만 보여줌, 현재 page를 포함한 페이지 번호 10개 */}
        {Array.from({ length: endPage - startPage + 1 }, (_, index) => (
          <PaginationItem key={index}>
            <PaginationLink
              isActive={page === index + startPage}
              onClick={() => setPage(index + startPage)}
            >
              {index + startPage}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            disabled={page === totalPages}
            onClick={() => totalPages > page && setPage(page + 1)}
          />
        </PaginationItem>
        <PaginationItem>
          <PaginationLast
            disabled={page === totalPages}
            onClick={() => page < totalPages && setPage(totalPages)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
