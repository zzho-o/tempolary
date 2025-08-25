import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import { userApi } from "@/api/user/api";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { InviteeResDto } from "@/api/user";
import { CancelIcon } from "@/common/icons";
import { personalGroupAPI } from "@/api/personal_group/api";
import Image from "next/image";

interface DropdownCardProps extends InviteeResDto {
  isSelected: boolean;
}

interface InviteesInputProps {
  onChange?: (invitee: InviteeResDto[]) => void;
  prevInvitees?: InviteeResDto[];
  currentPage?: "personalGroup" | "meetingHub";
}

export const InviteesInput = ({ onChange, prevInvitees, currentPage = "meetingHub" }: InviteesInputProps) => {
  const [keyword, setKeyword] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [searchedInvitees, setSearchedInvitees] = useState<DropdownCardProps[]>([]);
  const [selectedInvitees, setSelectedInvitees] = useState<InviteeResDto[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  // 참석자 검색 (키보드 입력 시 실시간 검색 )
  const debouncedKeyword = useDebounce(keyword, 500);
  const { data: invitees } = useQuery({
    queryKey: ["invitees", debouncedKeyword],
    queryFn: async () => {
      if (currentPage === "personalGroup") {
        const res = await personalGroupAPI.getPersonalGroupInvitees(0, debouncedKeyword);
        return res.items;
      }
      return userApi.getInvitees(debouncedKeyword);
    },
    enabled: !!debouncedKeyword,
  });

  useEffect(() => {
    if (invitees && invitees.length > 0) {
      setOpen(true);
      setSearchedInvitees(
        invitees.map((invitee) => ({
          ...invitee,
          isSelected: [...selectedInvitees, ...(prevInvitees || [])].some((selectedInvitee) => selectedInvitee.id === invitee.id),
        })),
      );
    } else {
      setOpen(false);
      setSearchedInvitees([]);
    }
  }, [invitees, selectedInvitees, prevInvitees]);

  useEffect(() => {
    onChange?.(selectedInvitees);
  }, [onChange, selectedInvitees]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setKeyword(value);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 200);
  };

  const handleSelect = (e: React.MouseEvent<HTMLDivElement>, invitee: DropdownCardProps) => {
    if (invitee.isSelected) return;
    setKeyword("");
    setSelectedInvitees([...selectedInvitees, invitee]);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 200);
  };

  const DropdownCard = ({ userName, email, isSelected }: DropdownCardProps) => {
    return (
      <div className="flex flex-row px-[10px] py-[2px] justify-between items-center gap-[30px]">
        <div className="flex flex-col gap-[4px]">
          <div className="flex flex-row items-center gap-1">
            {isSelected && <Image src="/circle_check.svg" alt="check" width={12} height={12} />}
            <span className={`label1-normal-medium ${isSelected ? "text-hy-blue" : ""}`}>{userName}</span>
          </div>
          <span className={`caption2-regular ${isSelected ? "text-[#78A3E8]" : "text-semantic-label-alternative"}`}>{email}</span>
        </div>
      </div>
    );
  };

  const UserTag = ({ userName, deletable }: { userName: string; deletable: boolean }) => {
    return (
      <div className="flex flex-row items-center gap-[4px] px-[4px] py-[2px] rounded-[8px] bg-semantic-fill-normal border border-line-non-opaque-primary">
        <span className="label1-reading-medium">{userName}</span>
        {deletable && (
          <CancelIcon
            width={16}
            height={16}
            className="cursor-pointer"
            onClick={() => {
              setSelectedInvitees(selectedInvitees.filter((invitee) => invitee.userName !== userName));
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div className="relative">
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <Input variant="outline_gray" ref={inputRef} value={keyword} onChange={handleChange} autoFocus={false} />
        <DropdownMenuTrigger asChild>
          <div className="w-full h-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="max-w-full max-h-[200px] overflow-y-auto space-y-[8px] py-[8px]"
          style={{
            zIndex: 1000,
          }}>
          {searchedInvitees &&
            searchedInvitees.length > 0 &&
            searchedInvitees?.map((invitee) => (
              <DropdownMenuItem
                key={invitee.id}
                onClick={(e) => handleSelect(e, invitee)}
                className={`cursor-pointer ${invitee.isSelected ? "cursor-not-allowed" : "hover:bg-semantic-fill-normal hover:border-none"} rounded-[4px]`}
                style={{
                  pointerEvents: invitee.isSelected ? "none" : "auto",
                }}>
                <DropdownCard {...invitee} />
              </DropdownMenuItem>
            ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="flex flex-wrap gap-[8px] mt-[8px] max-h-[100px] overflow-y-auto">
        {prevInvitees?.map((invitee) => (
          <UserTag key={invitee.id} userName={invitee.userName} deletable={false} />
        ))}
        {selectedInvitees.map((invitee) => (
          <UserTag key={invitee.id} userName={invitee.userName} deletable={true} />
        ))}
      </div>
    </div>
  );
};
