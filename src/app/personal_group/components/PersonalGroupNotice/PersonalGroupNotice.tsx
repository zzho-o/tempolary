import { PersonalGroupNoticeDesktop, PersonalGroupNoticeMobile } from "./index";

interface PersonalGroupNoticeProps {
  searchKeyword: string;
}

export default function PersonalGroupNotice({ searchKeyword }: PersonalGroupNoticeProps) {
  return (
    <>
      <div className="lg:hidden">
        <PersonalGroupNoticeMobile searchKeyword={searchKeyword} />
      </div>
      <div className="hidden lg:block">
        <PersonalGroupNoticeDesktop searchKeyword={searchKeyword} />
      </div>
    </>
  );
}
