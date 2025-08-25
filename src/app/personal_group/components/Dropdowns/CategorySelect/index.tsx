import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDownIcon } from "lucide-react";

type CategoryType = "Open" | "Private";

type CategorySelectProps = {
  category: CategoryType;
  setCategory: React.Dispatch<React.SetStateAction<CategoryType>>;
  disabled?: boolean;
};

const CategoryTagSelect = ({ category, setCategory, disabled }: CategorySelectProps) => {
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-full h-10 px-[14px] py-2 justify-between items-center text-left font-pretendard label1-normal-medium text-semantic-label-regular border border-semantic-line-non-opaque-primary bg-white relative disabled:bg-semantic-interaction-disabled disabled:border-semantic-label-disabled disabled:text-semantic-label-disabled disabled:cursor-not-allowed"
            disabled={disabled}>
            <div className="truncate">{category}</div>
            <ChevronDownIcon className="size-6" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="p-[8px] w-[var(--radix-dropdown-menu-trigger-width)]">
          <DropdownMenuRadioGroup value={category} onValueChange={(value) => setCategory(value as CategoryType)} className="w-full">
            <DropdownMenuRadioItem
              value="Open"
              className="w-full flex items-center px-[14px] py-[8px] text-sm text-[#171719] cursor-pointer hover:bg-gray-100 pl-[24px]">
              {"Open"}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem
              value="Private"
              className="w-full flex items-center px-[14px] py-[8px] text-sm text-[#171719] cursor-pointer hover:bg-gray-100 pl-[24px]">
              {"Private"}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default CategoryTagSelect;
