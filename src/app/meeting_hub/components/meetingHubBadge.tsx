import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface MeetingHubBadgeProps {
  type: "ONLINE" | "OFFLINE";
}

export const MeetingHubBadge = ({ type }: MeetingHubBadgeProps) => {
  return (
    <Badge variant="meetingHub"
      className={cn(type === "ONLINE" ? "bg-[#E3F8E4] text-[#16A34A]" : "bg-[#F1F1F1] text-[#6B7280]")}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          type === "ONLINE" ? "bg-green-500" : "bg-gray-500"
        )} />
      {type === "ONLINE" ? "Online" : "Offline"}
    </Badge>
  )
}