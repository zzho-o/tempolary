import { Button } from "@/components/ui/button";
import Tags from "./Tags";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef } from "react";

type NoticeHeaderProps = {
  setSelectedTabs: React.Dispatch<React.SetStateAction<number[]>>;
  setKeyword: React.Dispatch<React.SetStateAction<string | undefined>>;
};

const NoticeHeader = ({ setSelectedTabs, setKeyword }: NoticeHeaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const handleNewNotice = () => {
    router.push("/notice/new-notice");
  };
  return (
    <div className="flex lg:items-center lg:justify-between flex-col lg:flex-row gap-[24px] lg:gap-1">
      <Tags setSelectedTabs={setSelectedTabs} />
      <div className="flex">
        <Button
          variant="solid"
          size="medium"
          className="bg-hy-blue-gray hover:bg-hy-blue-gray/90 text-hy-blue hidden lg:block mr-[20px]"
          onClick={handleNewNotice}
        >
          Create
        </Button>
        <Input
          placeholder="Please enter your search term"
          className="w-full lg:w-[260px] h-[40px] mr-2 flex-shrink"
          ref={inputRef}
        />

        <div className="w-[40px] h-[40px] flex items-center justify-center bg-semantic-fill-normal cursor-pointer rounded-[8px] flex-shrink-0"
          onClick={() => {
            setKeyword(inputRef.current?.value);
          }}
        >
          <Image
            src="/search_icon.svg"
            alt="search"
            width={13.5}
            height={13.5}
            className="w-[13.5px] h-[13.5px]"
          />
        </div>
      </div>
    </div>
  );
};
export default NoticeHeader;
