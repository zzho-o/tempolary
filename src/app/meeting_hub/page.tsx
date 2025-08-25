"use client";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import Margin from "@/components/Margin";
import MeetingHubHeader from "./MeetingHubHeader";
import { useEffect, useState } from "react";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import { PaginationResDto } from "@/api/dto";
import { MeetingHubResmDto } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { useQuery } from "@tanstack/react-query";
import { meetingHubAPI } from "@/api/meeting_hub/api";
import MeetingModal from "./MeetingModal";
import { useModalStore } from "@/stores/useStore";
import EditMeeting from "./EditMeeting";
import { PageLayout } from "@/components/layout";
import { MeetingHubDateFilterType, MeetingHubSortOrder, MeetingHubSortType } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { CardTable, MobileBottomFloating } from "@/components";
import { Button } from "@/components/ui/button";
import { TableHeaderType } from "@/components/table/table.type";
import { MeetingHubBadge, MeetingHubCard } from "./components";
import { dateFormat, timeFormat } from "./utils";
import { MeetingHubDeleteModal } from "./components/meetingHubDeleteModal";

const breadcrumbItems = [{ label: "Meeting Hub", isCurrentPage: true }];
type types = "ALL" | "ONLINE" | "OFFLINE"

type MeetingHubListType = {
  title: string;
  type: React.ReactNode;
  time: string;
  date: string;
  participants: number;
}

const MeetingHub = () => {
  const { openModal } = useModalStore();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [type, setType] = useState<MeetingHubDateFilterType>("ALL");
  const [typeFilter, setTypeFilter] = useState<types>("ALL");
  const [keyword, setKeyword] = useState("");
  const [sortType, setSortType] = useState<MeetingHubSortType | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<MeetingHubSortOrder | undefined>(undefined);
  const [meetingHubList, setMeetingHubList] = useState<MeetingHubListType[]>([]);
  const { data: meetingHubData } = useQuery<
    PaginationResDto<MeetingHubResmDto>
  >({
    queryKey: ["meetingHubs", page, pageSize, keyword, type, typeFilter, sortType, sortOrder],
    queryFn: () =>
      meetingHubAPI.getMeetingHubList(
        pageSize,
        page,
        type,
        typeFilter,
        sortType,
        sortOrder,
        keyword
      ),
    placeholderData: (prev) => prev,
  });

  const headers: TableHeaderType[] = [
    { label: "Title", key: "title", width: 427 },
    { label: "Type", key: "type", width: 120, filterable: true,
      filterOptions: [{ label: "전체", value: "ALL" }, { label: "온라인", value: "ONLINE" }, { label: "오프라인", value: "OFFLINE" }],
      onFilter: (value) => {
        setTypeFilter(value as types);
      }
    },
    { label: "Time", key: "time", width: 120, sortable: true, 
      onSort: (direction) => {
      setSortType("TIME");
      setSortOrder(direction);
    } },
    { label: "Date", key: "date", width: 120, sortable: true, onSort: (direction) => {
      setSortType("DATE");
      setSortOrder(direction);
    } },
    { label: "Participants", key: "participants", width: 120 },
  ];

  useEffect(() => {
    if (!meetingHubData) return;
    setMeetingHubList(meetingHubData?.items.map((item) => ({
      ...item,
      title: item.title,
      type: <MeetingHubBadge type={item.type} />,
      time: timeFormat(item.startTime),
      date: dateFormat(item.startDate),
      participants: item.approvedParticipantCount,
    })) || []);
  }, [meetingHubData]);

  const handleClickMeeting = (meeting: MeetingHubResmDto) => {
    openModal("meeting", meeting);
  };

  return (
    <PageLayout>
      {/* 미팅 클릭시 나오는 모달 */}
      <MeetingModal />
      {/* 관리자용 미팅 수정 */}
      <EditMeeting />
      {/* 미팅 삭제 */}
      <MeetingHubDeleteModal />
      <CommonBreadcrumb items={breadcrumbItems} />
      <Margin H={40} />
      <MeetingHubHeader
        onTypeChange={setType}
        onSearch={setKeyword}
      />
      <Margin H={24} />
      <CardTable 
        headers={headers}
        data={meetingHubList}
        cardComponent={(meeting) => <MeetingHubCard meeting={meeting as MeetingHubResmDto} />}
        onRowClick={(row) => handleClickMeeting(row as MeetingHubResmDto)}
      />

      <Margin H={40} />
      <div className="flex justify-center items-center">
        <LxpPagination
          className="flex-1"
          setPage={setPage}
          totalPages={meetingHubData?.meta.totalPages || 1}
          page={page}
        />
      </div>
      <MobileBottomFloating>
        <Button
          variant="solid_secondary"
          size="medium"
          className="w-full text-hy-blue bg-hy-blue-gray"
          onClick={() => {
            openModal("createMeeting");
          }}
        >
          Create
        </Button>
      </MobileBottomFloating>
      <div className="lg:hidden mb-[80px]" />
    </PageLayout>
  );
};

export default MeetingHub;
