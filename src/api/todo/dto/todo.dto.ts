export interface TodoResDto {
  id: string;
  title: string;
  desc: string;
  isCompleted: boolean;
  dueDate?: Date;
}

export interface CreateTodoReqDto {
  title: string;
  description: string;
  dueDate?: Date;
  isAllDay: boolean;
}

export interface UpdateTodoReqDto {
  title: string;
  desc: string;
  dueDate?: Date;
  isAllDay: boolean;
}