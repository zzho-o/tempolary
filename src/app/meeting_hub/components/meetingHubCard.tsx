import { MeetingHubResmDto } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { dateFormat, timeFormat } from "../utils";
import { Card } from "@/components/ui/card";


interface MeetingHubCardProps {
  meeting: MeetingHubResmDto;
}

export const MeetingHubCard = ({ meeting }: MeetingHubCardProps) => {
  return (
    <Card className="flex flex-col gap-2 p-4">
      <span className="heading1-bold">{meeting.title}</span>
      <div className="flex items-center gap-2 text-semantic-label-alternative">
        {meeting.type}
        <span className="caption1-medium">{timeFormat(meeting.startTime)}</span>
        <span className="caption1-medium">{dateFormat(meeting.startDate)}</span>
      </div>
    </Card>
  )
}