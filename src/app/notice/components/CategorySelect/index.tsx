"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useModalStore } from "@/stores/useStore";
import { noticeCategoryAPI, NoticeCategoryResDto } from "@/api/notice";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { EditableInput } from "@/components";

interface CategorySelectProps {
  defaultCategory?: string;
  onSelect: (category: NoticeCategoryResDto) => void;
  error?: boolean;
}

const CategorySelect = ({ onSelect, error = false, defaultCategory }: CategorySelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<NoticeCategoryResDto | null>(null);
  const [newCategory, setNewCategory] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const { openModal, closeModal } = useModalStore();
  const queryClient = useQueryClient();
  // api
  const { data: categories } = useQuery({
    queryKey: ["notice-categories"],
    queryFn: () => noticeCategoryAPI.getNoticeCategory(),
    // staleTime: 1000 * 60 * 5, // 5분
  });

  useEffect(() => {
    if (defaultCategory && selectedCategory === null) {
      const category = categories?.find((item) => item.name === defaultCategory);
      if (category) {
        setSelectedCategory(category);
      }
    }
  }, [defaultCategory, categories, selectedCategory]);

  const { mutate: createCategory } = useMutation({
    mutationFn: (name: string) => noticeCategoryAPI.createNoticeCategory(name),
  });

  const { mutate: editCategory } = useMutation({
    mutationFn: ({ id, name }: { id: string, name: string }) => noticeCategoryAPI.updateNoticeCategory(id, name),
  });

  const { mutate: deleteCategory } = useMutation({
    mutationFn: ({ deleteId, replaceId }: { deleteId: string, replaceId: string }) => noticeCategoryAPI.deleteNoticeCategory(deleteId, replaceId),
  });

  const handleAddCategory = () => {
    const trimmed = newCategory.trim();
    if (!trimmed) return;
    createCategory(trimmed, {
      onSuccess: () => {
        setNewCategory("");
        queryClient.invalidateQueries({ queryKey: ["notice-categories"] });
      },
    });
  };

  const handleDelete = useCallback((item: NoticeCategoryResDto) => {
    const availableCategories = categories?.filter((t) => t.id !== item.id) || [];

    openModal("categoryDelete", {
      categoryToDelete: item,
      availableCategories,
      onConfirm: (replacement: string) => {
        deleteCategory({ deleteId: item.id, replaceId: replacement }, {
          onSuccess: (data) => {
            if (data.success) {
              toast.success("삭제 완료");
              queryClient.invalidateQueries({ queryKey: ["notice-categories"] });
              closeModal();
            } else {
              toast.error("삭제 실패");
            }
          },
          onError: () => {
            toast.error("삭제 실패");
          },
        });
      },
    });
  }, [categories, openModal, deleteCategory, queryClient, closeModal]);

  const handleEditSubmit = (id: string, value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    editCategory({ id, name: trimmed }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["notice-categories"] });
        if (selectedCategory?.id === id) {
          setSelectedCategory({ ...selectedCategory, name: trimmed });
        }
        toast.success("수정 완료");
      },
      onError: () => {
        toast.error("수정 실패");
      },
    });
  };

  const handleSelect = (item: NoticeCategoryResDto) => {
    setSelectedCategory(item);
    setIsOpen(false);
    onSelect(item);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline_reverse"
          size="medium"
          className={`w-full lg:max-w-[270px] h-[40px] px-[14px] py-[8px] justify-between items-center text-left font-pretendard text-[14px] font-medium text-[#171719] border border-[#DBDCDF] bg-white relative ${error ? "border-red-500" : ""}`} 
        >
          <div
            className={`truncate ${selectedCategory === null
              ? "text-[rgba(70,71,76,0.36)]"
              : "text-[#171719]"
              }`}
          >
            {selectedCategory?.name || "구분선택"}
          </div>
          <Image
            src="/arrow_down.svg"
            alt="arrow_down"
            width={10}
            height={10}
            className="absolute right-[14px] top-1/2 -translate-y-1/2"
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="p-0 py-[8px] w-[var(--radix-dropdown-menu-trigger-width)]" ref={menuRef}>
        <ul className="max-h-[180px] overflow-y-auto">
          {categories?.map((item, idx) => (
            <li
              key={idx}
              className={`flex justify-between items-center py-[13px] px-[24px] cursor-pointer ${selectedCategory?.id === item.id ? "bg-gray-100" : "hover:bg-gray-100"
                }`}
              onClick={() => handleSelect(item)}
            >
              <EditableInput
                value={item.name}
                onEdit={(value) => { handleEditSubmit(item.id, value) }}
                onDelete={() => handleDelete(item)}
                isLoading={false}
                isEditable={item.isDeletable}
              />
            </li>
          ))}
        </ul>

        <div className="border-t border-[#DBDCDF]" />

        <div className="flex items-center gap-[8px] px-[10px] mt-[14px] mb-[4px]">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="구분 추가"
            className="flex-1 px-[10px] py-[6px] border rounded-[8px] text-sm text-[#171719] border-[#DBDCDF] focus:outline-none"
          />
          <button
            className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] bg-[#EDF0FF]"
            onClick={handleAddCategory}
          >
            <Plus className="text-hy-blue" size={20} />
          </button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CategorySelect;
