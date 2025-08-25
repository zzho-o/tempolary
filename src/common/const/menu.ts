import { PermissionResource } from "@/api/auth/dto/role";
import { HomeIcon, CalendarIcon, NoticeIcon, PersonalGroupIcon, MeetingHubIcon, WebinarIcon, SettingsIcon, LearningJournalIcon } from "@/common/icons";

export type MenuType = {
  name: string;
  action: "path" | "_blank" | "_self";
  path?: string;
  icon?: React.ElementType;
  resource?: PermissionResource;
  children?: MenuType[];
  url?: string;
  imageUrl?: string;
};

export const menuList: MenuType[] = [
  {
    name: "Home",
    path: "/",
    icon: HomeIcon,
    action: "path",
  },
  {
    name: "Calendar",
    path: "/calendar",
    icon: CalendarIcon,
    resource: PermissionResource.CALENDAR,
    action: "path",
  },
  {
    name: "Notice",
    path: "/notice",
    icon: NoticeIcon,
    resource: PermissionResource.NOTICE,
    action: "path",
  },
  {
    name: "Personal Group",
    path: "/personal_group",
    icon: PersonalGroupIcon,
    resource: PermissionResource.PERSONAL_GROUP,
    action: "path",
  },
  {
    name: "Meeting Hub",
    path: "/meeting_hub",
    icon: MeetingHubIcon,
    resource: PermissionResource.MEETING_HUB,
    action: "path",
  },
  {
    name: "Webinar",
    path: "/webinar",
    icon: WebinarIcon,
    resource: PermissionResource.WEBINAR,
    action: "path",
  },
  {
    name: "Learning Journal",
    path: "/learning-journal",
    icon: LearningJournalIcon,
    action: "path",
  },
];

export const managementMenuList: MenuType[] = [
  {
    name: "Setting",
    path: "/management/user",
    icon: SettingsIcon,
    resource: PermissionResource.MANAGEMENT,
    action: "path",
    children: [
      {
        name: "사용자 관리",
        path: "/management/user",
        action: "path",
      },
      {
        name: "사용자 유형별 권한 관리",
        path: "/management/permissions",
        action: "path",
      },
      {
        name: "팝업 관리",
        path: "/management/popup",
        action: "path",
      },
    ],
  },
];

export const thirdPartyMenuList: MenuType[] = [
  {
    name: "Panopto",
    url: "https://apac-3.ap.panopto.com/Panopto/Pages/Home.aspx",
    action: "_blank",
    imageUrl: "/panopto.png",
  },
  {
    name: "slack",
    url: "slack://open",
    action: "_self",
    imageUrl: "/slack.png",
  },
  {
    name: "zoom",
    url: "zoommtg://zoom.us",
    action: "_self",
    imageUrl: "/zoom.png",
  },
]
