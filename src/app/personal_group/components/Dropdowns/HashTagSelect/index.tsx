import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Dispatch, SetStateAction } from "react";
import { ChevronDownIcon } from "lucide-react";
import { personalGroupAPI } from "@/api/personal_group/api";
import { useQuery } from "@tanstack/react-query";

type HashTagSelectProps = {
  selectedTags: number[];
  setSelectedTags: Dispatch<SetStateAction<number[]>>;
  currentPage?: "personalGroup" | "meetingHub";
};

const AVAILABLE_TAGS = [
  { id: 1, name: "재미있는" },
  { id: 2, name: "야구" },
  { id: 3, name: "해시태그 01" },
  { id: 4, name: "일상" },
  { id: 5, name: "여행" },
  { id: 6, name: "맛집" },
  { id: 7, name: "패션" },
  { id: 8, name: "오늘의점심" },
  { id: 9, name: "주말나들이" },
  { id: 10, name: "캠페인" },
  { id: 11, name: "데일리" },
  { id: 12, name: "취미" },
  { id: 13, name: "카페" },
  { id: 14, name: "운동" },
  { id: 15, name: "부산여행" },
];

const HashTagSelect = ({ selectedTags, setSelectedTags, currentPage = "meetingHub" }: HashTagSelectProps) => {
  // 퍼스널 그룹에서 사용하는 해시태그 목록 조회
  const { data: hashtags } = useQuery({
    queryKey: ["management", "hashtags", "all", currentPage],
    queryFn: () => personalGroupAPI.getPersonalGroupHashtags(),
  });

  const availableTags = currentPage === "personalGroup" ? hashtags : AVAILABLE_TAGS;

  const toggleTag = (tagId: number) => {
    setSelectedTags((prev) => (prev.includes(tagId) ? prev.filter((t) => t !== tagId) : [...prev, tagId]));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="w-full min-h-10 border border-semantic-line-non-opaque-primary rounded-[8px] px-4 py-2 flex items-center justify-between bg-white cursor-pointer relative">
          {selectedTags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedTags.map((tagId) => {
                const tag = availableTags?.find((t) => t.id === tagId);
                return (
                  <Badge key={tagId} variant="outline" className="text-hy-blue border-hy-blue">
                    {tag?.name || tagId}
                  </Badge>
                );
              })}
            </div>
          ) : (
            <span className="text-gray-400 text-sm">해시태그를 선택하세요</span>
          )}
          <ChevronDownIcon className="size-6 text-semantic-label-regular shrink-0" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="flex flex-wrap gap-2 p-3 w-[var(--radix-dropdown-menu-trigger-width)]">
        {availableTags?.map((tag) => (
          <div
            key={tag.id}
            onClick={() => toggleTag(tag.id)}
            className={`px-3 py-1 rounded-full border cursor-pointer text-sm ${
              selectedTags.includes(tag.id) ? "bg-white text-hy-blue border-hy-blue font-bold" : "bg-white text-hy-blue/40 border-hy-blue/40"
            }`}>
            {tag.name}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default HashTagSelect;
