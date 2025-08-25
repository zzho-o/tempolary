import { cn } from "@/lib/utils";
import LxpSelect from "./lxpSelect";

interface LxpPaginationSelectProps {
  className?: string;
  onChange: (value: string) => void;
}

export function LxpPaginationSelect({ onChange, className }: LxpPaginationSelectProps) {
  const options = [
    { label: '10개', value: '10' },
    { label: '25개', value: '25' },
    { label: '50개', value: '50' },
    { label: '100개', value: '100' },
  ];
  return (
    <div className={cn("flex items-center justify-end", className)}>
      <LxpSelect options={options} onChange={onChange} defaultValue="10" className="w-[162px]" />
    </div >
  );
}