"use client";

import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function SubmitModal({
  type,
  isModalOpen,
  setIsModalOpen,
  updatedSubmissionId,
}: {
  type: "save" | "submit";
  isModalOpen: boolean;
  setIsModalOpen: (isModalOpen: boolean) => void;
  updatedSubmissionId: string | null;
}) {
  const router = useRouter();

  const onCloseModal = () => {
    setIsModalOpen(false);
    router.push(`/learning-journal/submissions/${updatedSubmissionId}`);
  };

  return (
    <CommonModal
      title={type === "save" ? "Saved" : "Submitted"}
      open={isModalOpen}
      onOpenChange={setIsModalOpen}
      action={
        <Button
          className="w-full h-10 bg-hy-blue text-semantic-static-gray"
          onClick={onCloseModal}
        >
          Close
        </Button>
      }
    >
      {type === "save" && (
        <article className="flex flex-col items-center gap-2">
          <p className="label1-reading-medium text-semantic-label-neutral">
            Please be sure to submit before the due date.
          </p>
          <p className="body1-reading-bold text-semantic-regular">
            Due Date: 2025.07.19
          </p>
        </article>
      )}
    </CommonModal>
  );
}
