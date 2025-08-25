"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
export const CommonModal = ({
  title,
  children,
  action,
  open = false,
  onOpenChange,
  className,
  isLoading = false,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  open?: boolean;
  className?: string;
  onOpenChange?: (val: boolean) => void;
  isLoading?: boolean;
}) => {
  const [isKeyboardUp, setIsKeyboardUp] = useState(false);

  useEffect(() => {
    const handleVisualViewportResize = () => {
      if (visualViewport && typeof window !== "undefined") {
        const keyboardUp = window.innerHeight > visualViewport.height;
        setIsKeyboardUp(keyboardUp);
      }
    };

    if (typeof window !== "undefined" && visualViewport) {
      visualViewport.addEventListener("resize", handleVisualViewportResize);

      return () => {
        visualViewport?.removeEventListener("resize", handleVisualViewportResize);
      };
    }
  }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn("w-[calc(100vw-40px)] lg:w-[420px] max-w-[420px] flex flex-col", isKeyboardUp ? "max-h-[50vh] mt-[-15vh]" : "max-h-[80vh]", className)}>
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="text-[#171719] text-[20px] font-semibold leading-[140%] text-center">{title}</DialogTitle>
          <DialogDescription className="sr-only">{title} 모달</DialogDescription>
        </DialogHeader>
        <div className={cn("flex-1 min-h-0 overflow-y-auto", isKeyboardUp ? "max-h-[calc(50vh-200px)]" : "max-h-[676px]")}>{children}</div>
        {action && <div className="flex justify-end mt-[28px] flex-shrink-0">{action}</div>}
        {isLoading && (
          <div className="flex justify-center items-center w-full h-full absolute top-0 left-0 bg-white/50 z-10 rounded-[20px]">
            <Loader2 className="w-10 h-10 animate-spin" />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
