import * as React from "react";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const InputVariant = cva(
  cn(
    "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
    "focus-visible:border-hy-blue",
    "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
  ),
  {
    variants: {
      variant: {
        default: cn("focus-visible:border-hy-blue"),
        outline_gray: cn(
          "flex px-[14px] py-[8px] justify-between items-center self-stretch rounded-[8px] border border-[#DBDCDF] bg-white mb-0",
          "focus-visible:border-[#DBDCDF]"
        ),
      },
      size: {
        default: "py-[15px] pl-[14px] pr-[8px] h-[40px] items-center",
        thin: "p-[8px 8px 14px] text-sm",
        number: "text-center",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Input({
  className,
  type,
  variant,
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof InputVariant>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(InputVariant({ variant, className }))}
      {...props}
    />
  );
}

export { Input, InputVariant };
