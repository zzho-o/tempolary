import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { noticeCategoryAPI, NoticeCategoryResDto } from "@/api/notice";
import { CheckIcon } from "@/common/icons/common";
type NoticeTagsProps = {
  setSelectedTabs: React.Dispatch<React.SetStateAction<number[]>>;
};
interface Category extends NoticeCategoryResDto {
  isSelected: boolean;
}
const Tags = ({ setSelectedTabs }: NoticeTagsProps) => {
  const [categorys, setCategorys] = useState<Category[]>([]);
  const [isAllActive, setIsAllActive] = useState(false);
  const { data: categoryList } = useQuery<NoticeCategoryResDto[]>({
    queryKey: ["categoryList"],
    queryFn: () => noticeCategoryAPI.getNoticeCategory(),
    placeholderData: (previousData) => previousData,
  });

  useEffect(() => {
    setCategorys(categoryList?.map((item) => ({ ...item, isDeletable: true, isSelected: true })) ?? []);
  }, [categoryList]);

  useEffect(() => {
    setSelectedTabs(categorys.filter((item) => item.isSelected).map((item) => Number(item.id)));
  }, [categorys, setSelectedTabs]);

  useEffect(() => {
    setIsAllActive(categorys.reduce((acc, item) => acc && item.isSelected, true));
  }, [categorys, setIsAllActive]);

  const toggleCategory = (id: number) => {
    setCategorys((prev) => prev.map((item) => ({ ...item, isSelected: Number(item.id) === id ? !item.isSelected : item.isSelected })));
  };

  const toggleAllCategory = () => {
    if (isAllActive) return;
    setCategorys(prev => prev.map((item) => ({ ...item, isSelected: !isAllActive })));
  }

  const TabButton = ({ item, onClick }: { item: Category; onClick: () => void }) => {
    return (
      <Button
        onClick={onClick}
        variant="outline_reverse"
        className={cn("h-[40px] px-[16px]", {
          "border-semantic-label-disabled text-semantic-label-disabled": !item.isSelected,
          "data-[state=active]": item.isSelected,
          "bg-white border-hy-blue text-hy-blue": item.isSelected,
        })}>
        <span>{item.name}</span>
        <CheckIcon width={10.5} height={10.5} fill={item.isSelected ? "#0626a9" : "rgba(70, 71, 76, 0.2)"} />
      </Button>
    );
  };

  return (
    <div className="flex gap-[10px] w-full lg:w-auto overflow-x-auto no-scrollbar">
      <TabButton item={{ name: "ALL", id: "0", isDeletable: false, isSelected: isAllActive }} onClick={() => toggleAllCategory()} />
      {categorys.map((item, idx) => (
        <TabButton
          key={idx}
          item={item}
          onClick={() => {
            if (Number(item.id) === 0) {
              toggleAllCategory();
            } else {
              toggleCategory(Number(item.id));
            }
          }}
        />
      ))}
    </div>
  );
};

export default Tags;
