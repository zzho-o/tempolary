import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function ActionButton({
  children,
  className,
  disabled,
  ...props
}: ActionButtonProps) {
  return (
    <div
      className={cn(
        "flex size-10 justify-center items-center shrink-0 rounded-[8px] bg-semantic-fill-normal cursor-pointer hover:bg-semantic-fill-normal/70",
        disabled && "cursor-not-allowed text-semantic-label-disabled",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
