import { LeftArrowIcon, RightArrowIcon } from "@/common/icons";
import { cn } from "@/lib/utils";

interface ControlsProps {
  className?: string;
  onPrevClick?: () => void;
  onNextClick?: () => void;
}

export default function Controls({
  className,
  onPrevClick,
  onNextClick,
}: ControlsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex flex-col items-center gap-1">
        <button
          className="size-8 border border-semantic-line-non-opaque-primary flex items-center justify-center cursor-pointer"
          onClick={onPrevClick}
        >
          <LeftArrowIcon />
        </button>
        <span className="caption1-medium text-semantic-label-neutral">
          이전
        </span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <button
          className="size-8 border border-semantic-line-non-opaque-primary flex items-center justify-center cursor-pointer"
          onClick={onNextClick}
        >
          <RightArrowIcon />
        </button>
        <span className="caption1-medium text-semantic-label-neutral">
          다음
        </span>
      </div>
    </div>
  );
}
