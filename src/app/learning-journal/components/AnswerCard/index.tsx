import { PlayIcon, ImageIcon } from "@/common/icons";
import { cn } from "@/lib/utils";

interface AnswerCardProps {
  questionType:
    | "LONG_TEXT"
    | "SHORT_TEXT"
    | "EVALUATION_SCORE"
    | "FILE_OR_IMAGE"
    | "VIDEO";
  questionNumber: number;
  question: string;
  answer?: string;
  files?: Array<{
    key: string;
    name: string;
    url: string;
  }>;
}

export default function AnswerCard({
  questionType,
  questionNumber,
  question,
  answer,
  files,
}: AnswerCardProps) {
  const renderAnswer = () => {
    switch (questionType) {
      case "LONG_TEXT":
      case "SHORT_TEXT":
        return (
          <div className="p-4 bg-semantic-fill-normal rounded-[8px] body1-reading-medium text-semantic-label-regular flex flex-col">
            <p className="whitespace-normal">{answer}</p>
            <p className="self-end text-semantic-label-neutral">
              <span className="caption1-bold">{answer?.length}</span>
              <span className="caption1-medium">
                /{questionType === "LONG_TEXT" ? 300 : 50}
              </span>
            </p>
          </div>
        );
      case "EVALUATION_SCORE":
        return (
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((score) => (
              <div key={score} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "size-9 bg-white rounded-[8px] border border-hy-blue-light-gray flex items-center justify-center body1-bold",
                    answer === score.toString() &&
                      "bg-hy-blue text-white border-none"
                  )}
                >
                  {score}
                </div>
                <span className="caption1-medium text-semantic-label-neutral">
                  {score === 1 && "아니다"}
                  {score === 3 && "보통"}
                  {score === 5 && "그렇다"}
                </span>
              </div>
            ))}
          </div>
        );
      case "FILE_OR_IMAGE":
      case "VIDEO":
        const IconComponent =
          questionType === "FILE_OR_IMAGE" ? ImageIcon : PlayIcon;
        return (
          <div className="flex flex-col gap-4">
            {Array.isArray(files) &&
              files.map((file, index) => (
                <a
                  key={index}
                  href={file.url}
                  target="_blank"
                  download={file.url}
                  className="p-4 bg-hy-blue-gray border border-hy-blue rounded-[8px] body1-reading-medium text-hy-blue flex items-center gap-[10px] w-fit cursor-pointer hover:bg-hy-blue-gray/80 transition-colors"
                >
                  <IconComponent />
                  <span>{file.name}</span>
                </a>
              ))}
          </div>
        );
    }
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="body1-reading-medium text-hy-blue">
          Question {questionNumber}
        </span>
        <p className="body1-reading-medium">{question}</p>
      </div>
      {renderAnswer()}
    </div>
  );
}
