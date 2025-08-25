import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRef } from "react";

interface SortButtonProps {
  onSort?: (direction: "ASC" | "DESC") => void;
}

export const SortButton = ({ onSort }: SortButtonProps) => {
  const direction = useRef<"ASC" | "DESC">("ASC");

  return (
    <Button variant="ghost" size="icon" onClick={() => {
      direction.current = direction.current === "ASC" ? "DESC" : "ASC";
      onSort?.(direction.current);
    }}>
      <Image src="/sort_icon.svg" alt="sort" width={20} height={20} />
    </Button>
  )
}