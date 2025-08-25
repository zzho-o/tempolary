import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-all disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[24px] shrink-0 [&_svg]:shrink-0 outline-none aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        ghost: "hover:bg-accent dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        hy: "cursor-pointer",
        solid: cn(
          "bg-hy-blue text-white", //font
          "hover:bg-hy-blue/90", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled", //disabled
        ),
        solid_secondary: cn(
          "bg-hy-blue-gray text-hy-blue", //font
          "hover:bg-hy-blue-gray/80", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled", //disabled
        ),
        solid_grey: cn(
          "bg-semantic-fill-strong text-semantic-label-alternative", //font
          "hover:bg-semantic-fill-strong/90", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled", //disabled
        ),
        outline: cn(
          "border border-hy-blue text-hy-blue", //font
          "hover:bg-hy-blue/10", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:border-semantic-label-disabled disabled:text-semantic-label-disabled", //disabled
        ),
        outline_grey: cn(
          "border border-semantic-line-opaque-primary text-black", //font
          "hover:bg-semantic-fill-strong/90", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:border-semantic-label-disabled disabled:text-semantic-label-disabled", //disabled
        ),
        outline_reverse: cn(
          "border disabled:border-hy-blue disabled:text-hy-blue", //font
          "hover:bg-hy-blue/10", //hover
          "disabled:cursor-not-allowed", //pressed
          "border-semantic-label-disabled text-semantic-label-disabled", //disabled
        ),
        // todo: 아래 두개는 아직 사용하지 않는 버튼이라 추후 업데이트 필요
        secondary: cn(
          "bg-hy-blue text-white", //font
          "hover:bg-hy-blue/90", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled", //disabled
        ),
        assistive: cn(
          "bg-hy-blue text-white", //font
          "hover:bg-hy-blue/90", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:bg-semantic-label-disabled", //disabled
        ),
        icon: cn(
          "rounded-0 border-1 border-solid border-semantic-line-opaque-primary",
          "bg-transparent", // bg
          "hover:bg-[#DBDCDF]", //hover
          "disabled:cursor-not-allowed", //pressed
          "disabled:bg-[#F1F1F3]", //disabled
        ),
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3",
        lg: "h-10 rounded-md px-6",
        icon: "size-8",
        large: cn("px-[28px] py-[12px] rounded-[10px] has-[>svg]:pr-6", "body1-normal-bold"),
        medium: cn("px-[20px] py-[9px] rounded-[8px] has-[>svg]:pr-[10px]", "body2-normal-bold"),
        small: cn("px-[14px] py-[7px] rounded-[6px] has-[>svg]:pr-3", "label2-bold"),
        tiny: cn("px-[8px] py-[4px] rounded-[4px] has-[>svg]:pr-2", "caption2-bold"),
      },
    },
    defaultVariants: {
      variant: "default",
      size: "medium",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
