export type QuestionCardProps = {
  questionNumber: number;
  question: string;
  questionType:
    | "LONG_TEXT"
    | "SHORT_TEXT"
    | "EVALUATION_SCORE"
    | "FILE_OR_IMAGE"
    | "VIDEO";
  answer?: string;
  files?: Array<{
    key: string;
    name: string;
    url: string;
  }>;
  onFileUploadSuccess?: (keys: string[]) => void;
};
