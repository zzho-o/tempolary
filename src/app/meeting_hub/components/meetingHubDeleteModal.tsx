"use client"

import { meetingHubAPI } from "@/api/meeting_hub/api";
import { MeetingHubDetailDto } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { CommonModal } from "@/components/modal"
import { Button } from "@/components/ui/button"
import { useModalStore } from "@/stores/useStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";


export const MeetingHubDeleteModal = () => {
  const { modalType, closeModal, modalData } = useModalStore();
  const isOpen = modalType === "deleteMeeting";
  const meetingId = modalData as MeetingHubDetailDto;
  const queryClient = useQueryClient();
  const { mutate: deleteMeeting, isPending } = useMutation({
    mutationFn: () => {
      return meetingHubAPI.deleteMeetingHub(meetingId.id);
    },
    onSuccess: (res) => {
      if( res.success ){
        closeModal();
        toast.success("미팅 삭제에 성공했습니다.");
        queryClient.invalidateQueries({ queryKey: ["meetingHubs"] });
      } else {
        toast.error(
          "미팅 삭제에 실패했습니다."
        );
      }
    },
    onError: () => {
      toast.error("미팅 삭제에 실패했습니다.");
    },
  });

  return (
    <CommonModal title="Meeting 삭제 " open={isOpen} isLoading={isPending} onOpenChange={closeModal} action={
      <div className="flex gap-2 w-full justify-center">
        <Button variant="solid_grey" onClick={closeModal} className="flex-1">취소</Button>
        <Button variant="solid" onClick={() => deleteMeeting()} className="flex-1" disabled={isPending}>삭제</Button>
      </div>
    }>
      <div className="flex flex-col gap-2 label1-reading-medium text-center mt-[20px]">
        <span className="text-red-500">*미팅을 취소합니다.</span>
        <span className="text-semantic-label-alternative">
          미팅 데이터 삭제와 함께 참석자에게 <br />
          취소 알림이 보내집니다. <br />
          그래도 삭제하시겠습니까?
        </span>
      </div>
    </CommonModal>
  )
}