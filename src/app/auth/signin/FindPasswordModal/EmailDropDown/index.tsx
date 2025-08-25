import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { useState } from "react";

const Emails = ["gmail.com", "naver.com", "kakao.com"];
// <input  />

const EmailDropDown = () => {
  const [position, setPosition] = useState("");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex w-full h-[40px] justify-between items-center rounded-[8px] border border-[#DBDCDF] bg-white text-[#171719] label1-normal-medium"
        >
          <div className="flex  flex-row ">{position}</div>

          <Image
            src="/arrow_down.svg"
            alt="arrow_down"
            width={10}
            height={5}
            className="w-[10px] h-[5px] cursor-pointer absolute top-1/2 right-[14px] -translate-y-1/2"
            draggable={false}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[143px]">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          {Emails.map((item, idx) => {
            return (
              <DropdownMenuRadioItem key={idx} value={item}>
                {item}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default EmailDropDown;
