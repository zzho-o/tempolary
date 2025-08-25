"use client";

import { todoApi } from "@/api/todo/todoApi";
import { formatDateTimeToDate } from "@/common/utils";
import { CreateTodoModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

const ToDoListMobile = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const queryClient = useQueryClient();
  
  /**
   * api
   */
  const { data: todoList } = useQuery({
    queryKey: ["todoList"],
    queryFn: () => todoApi.getTodos(),
    placeholderData: (previousData) => previousData,
  });
  
  // todo: 완료 처리
  const { mutate: toggleCompleteTodo } = useMutation({
    mutationFn: todoApi.toggleCompleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todoList"] });
    },
  });

  const { mutate: deleteTodo } = useMutation({
    mutationFn: todoApi.deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todoList"] });
      queryClient.invalidateQueries({ queryKey: ["calendar"] });
    },
  });
  
  const handleCreateModalOpen = () => {
    setIsCreateModalOpen(true);
  };

  const handleToggleCompleteTodo = (id: string) => {
    toggleCompleteTodo(id);
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodo(id);
  };
  return (
    <div className="relative rounded-[8px] w-full max-h-[460px] border border-line-non-opaque-primary bg-white shadow-[4px_6px_18px_0px_rgba(0,0,0,0.06)] pl-[24px] pt-[24px] pr-1">
      <div className="pointer-events-none absolute bottom-[0px] w-[calc(100%-48px)] h-[60px] bg-gradient-to-t from-white to-transparent z-10" />
      <div className="flex items-center heading1-bold">
        <Image
          src="/todo_home.svg"
          alt="todo"
          width={22}
          height={22}
          className="w-[22px] h-[22px]"
          draggable={false}
        />
        <div className="ml-[8px]" />
        <span>To - Do list</span>
        <div className="ml-[20px]" />
        <Button onClick={handleCreateModalOpen} variant="solid_secondary" size="small">
          <span>Create</span>
        </Button>
      </div>
      <div className="mt-[25px]" />
      <div className="flex flex-col gap-[18px] overflow-y-auto pr-[7px] max-h-[375px]">
        {todoList?.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full">
            <span className="label2-medium text-[#70737C]">No tasks</span>
          </div>
        )}
        {todoList?.map((item, idx) => (
          <div
            className="flex flex-row justify-between items-center w-full border-b border-b-line-non-opaque-primary pb-[18px] gap-[2px]"
            key={idx}
          >
            <div className="flex flex-col items-start w-full gap-[1px] overflow-hidden">
              <div className="flex flex-row items-center gap-2 w-full min-w-0">
                <Image
                  src={item.isCompleted ? "/todo_checked.svg" : "/todo_unchecked.svg"}
                  alt="unchecked"
                  width={26}
                  height={26}
                  className="w-[20px] h-[20px] cursor-pointer flex-shrink-0"
                  draggable={false}
                  onClick={() => handleToggleCompleteTodo(item.id)}
                />
                <span className="body1-normal-medium truncate flex-1 min-w-0">{item.title}</span>
              </div>
              <span className="ml-[26px] label2-medium text-semantic-label-alternative">{formatDateTimeToDate(item.dueDate?.toString() ?? "")}</span>
            </div>
            <button onClick={() => handleDeleteTodo(item.id)} className="flex-shrink-0 w-8 h-8 border border-line-non-opaque-primary flex items-center justify-center cursor-pointer">
              <Image
                src="/trash.svg"
                alt="delete"
                width={20}
                height={20}
                className="w-[20px] h-[20px]"
              />
            </button>
          </div>
        ))}
      </div>
      <CreateTodoModal
        setIsOpen={setIsCreateModalOpen}
        open={isCreateModalOpen}
        needDate={false}
      />
    </div>
  );
};

export default ToDoListMobile;
