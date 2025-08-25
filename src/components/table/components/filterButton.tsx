"use client";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface FilterButtonProps {
  options?: {
    label: string;
    value: string;
  }[];
  onFilter?: (value: string) => void;
}

export const FilterButton = ({ options, onFilter }: FilterButtonProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [filter, setFilter] = useState<string>("ALL");

  return (
    <Popover
      open={isDropdownOpen}
      onOpenChange={setIsDropdownOpen}
    >
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon">
          <Image
            src="/todo_home.svg"
            alt="sort"
            width={20}
            height={20}
          />     
        </Button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-[160px] p-2 space-y-1">
        {options?.map((option) => (
          <div
            key={option.value}
            className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md cursor-pointer text-sm"
            onClick={() => {
              setFilter(option.value);
              onFilter?.(option.value);
              setIsDropdownOpen(false);
            }}
          >
            <Checkbox checked={filter === option.value} />
            <span>{option.label}</span>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  )
}