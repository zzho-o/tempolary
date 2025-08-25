import { CreateLearningJournalTemplateDto } from "@/api/learning_journal/dto/learning_journal.dto";
import { FieldErrors } from "react-hook-form";

export interface FormSectionProps {
  title: string;
  inputType?: "text" | "date" | "evaluation" | "question";
  name?: string;
  error?: FieldErrors<CreateLearningJournalTemplateDto>;
  onAddQuestion?: () => void;
  children?: React.ReactNode;
}
