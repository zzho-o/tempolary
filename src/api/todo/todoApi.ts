import { API } from "@/api/api";
import { ApiResponse } from "../dto/common";
import { CreateTodoReqDto, TodoResDto } from "./dto/todo.dto";

const TODO_URL = "/todo";

export const todoApi = {
  getTodos: async (): Promise<TodoResDto[]> => {
    const res = await API.get(TODO_URL);
    return res.data;
  },

  createTodo: async (data: CreateTodoReqDto): Promise<ApiResponse<TodoResDto>> => {
    const res = await API.post(TODO_URL, data);
    return res;
  },

  deleteTodo: async (id: string): Promise<ApiResponse<void>> => {
    const res = await API.delete(`${TODO_URL}/${id}`);
    return res;
  },

  toggleCompleteTodo: async (id: string): Promise<ApiResponse<void>> => {
    const res = await API.patch(`${TODO_URL}/${id}/toggle-complete`);
    return res;
  },
};