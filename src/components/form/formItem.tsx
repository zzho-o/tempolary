import { cn } from "@/lib/utils";
import { Label } from "@radix-ui/react-label";

interface FormItemProps {
  children?: React.ReactNode;
  id?: string;
  label?: string | React.ReactNode;
  error?: string;
  required?: boolean;
  labelPostContent?: React.ReactNode;
  className?: string;
}

export const FormItem = ({ children, id, label, error, required, labelPostContent, className }: FormItemProps) => {
  return (
    <div className={cn("space-y-[8px] flex flex-col w-full", className)}>
      <div className="flex flex-row items-center justify-between gap-[4px]">
        <Label htmlFor={id} className="caption1-medium text-semantic-label-alternative">
          {label}
          {required && <span className="text-semantic-negative">*</span>}
        </Label>
        {labelPostContent}
      </div>
      {children}
      {error && (
        <div className="h-[14px]">
          <p className="text-semantic-negative caption2-regular">{error}</p>
        </div>
      )}
    </div>
  );
};
