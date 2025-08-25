import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useModalStore } from "@/stores/useStore";
import { CategoryDeleteData } from "@/stores/useStore/type";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { useState } from "react";

const CategoryDeleteModal = () => {
  const { modalType, closeModal, modalData } = useModalStore();
  const data = modalData as CategoryDeleteData;
  const isOpen = modalType === "categoryDelete";
  const [toCategory, setToCategory] = useState<{ id: string; name: string } | null>(null);

  const handleDelete = () => {
    data.onConfirm(toCategory?.id || "");
  };

  return (
    <CommonModal
      title="구분자 삭제 및 이동"
      open={isOpen}
      onOpenChange={closeModal}
    >
      <div className="mt-[16px] flex flex-col gap-[16px]">
        <Input
          className="flex h-[40px] px-[14px] py-[12px] flex-col items-start flex-1 rounded-[8px] bg-[#F1F1F3] w-full"
          readOnly
          placeholder={`${data?.categoryToDelete.name}`}
          disabled={true}
        />
        <div className="label1-reading-medium text-semantic-label-neutral">
          <span>해당 구분자 내 게시글을 옮길 다른 구분자를 선택해주세요.</span>
        </div>
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-full h-[40px] px-[14px] py-[8px] justify-between items-center text-left font-pretendard text-[14px] font-medium text-[#171719] border border-[#DBDCDF] bg-white relative"
              >
                <div className="truncate">{toCategory?.name || "구분 선택"}</div>
                <Image
                  src="/arrow_down.svg"
                  alt="arrow_down"
                  width={16}
                  height={16}
                  className="absolute right-[14px] top-1/2 -translate-y-1/2"
                />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="p-[8px] w-[var(--radix-dropdown-menu-trigger-width)]">
              <DropdownMenuRadioGroup
                value={toCategory?.id || ""}
                onValueChange={(value) => {
                  const category = data?.availableCategories.find((item) => item.id === value);
                  if (category) {
                    setToCategory(category);
                  }
                }}
                className="w-full"
              >
                {data?.availableCategories.map((item, idx) => (
                  <DropdownMenuRadioItem
                    key={idx}
                    value={item.id}
                    className="w-full flex items-center px-[14px] py-[8px] text-sm text-[#171719] cursor-pointer hover:bg-gray-100 pl-[24px]"
                  >
                    {item.name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button variant="solid" size="medium" className="w-full" onClick={handleDelete}>
          삭제 후 이동
        </Button>
      </div>
    </CommonModal>
  );
};

export default CategoryDeleteModal;
