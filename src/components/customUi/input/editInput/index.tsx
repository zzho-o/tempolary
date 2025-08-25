"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Loader2Icon } from 'lucide-react';

interface EditableInputProps {
  value: string;
  onEdit?: (value: string) => void;
  onDelete?: () => void;
  isLoading?: boolean;
  isEditable?: boolean;
}

const EditableInput = ({ value, onEdit, onDelete, isLoading, isEditable = true }: EditableInputProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedLabel, setEditedLabel] = useState(value);

  useEffect(() => {
    if (onEdit) {
      setTimeout(() => {
        setIsEditing(false);
      }, 100);
    }
  }, [onEdit]);

  const onEditClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // 이벤트 버블링 방지
    if (isEditing) {
      onEdit?.(editedLabel);
    } else {
      setIsEditing(true);
    }
  };

  const onDeleteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // 이벤트 버블링 방지
    onDelete?.();
  };


  return (
    <div 
      className="w-full h-full flex items-center justify-steart relative" 
    >
      <span className="label1-reading-medium w-full">
        {isEditing ? (
          <input
            type="text"
            value={editedLabel}
            onChange={(e) => setEditedLabel(e.target.value)}
            className="label1-reading-medium border-none outline-none w-full"
            onClick={(e) => e.stopPropagation()} // 입력 중 클릭 이벤트 방지
          />
        ) : (
          value
        )}
      </span>
      {value && isEditable && (
        <div 
          className="flex items-center gap-[6px] absolute right-0"
          onClick={(e) => e.stopPropagation()} // 아이콘 영역 클릭 이벤트 방지
        >
          <Button className="flex items-center p-0 m-0" variant="hy" onClick={onDeleteClick}>
            <Image src={"/trash.svg"} alt="delete" width={18} height={18} />
          </Button>
          <Button className="flex items-center p-0 m-0" variant="hy" onClick={onEditClick}>
            {isLoading ? <Loader2Icon className="animate-spin w-[18px] h-[18px]" /> : <Image src={"/pencil.svg"} alt="pencil" width={18} height={18} />}
          </Button>
          
        </div>
      )}
    </div>
  );
};

export default EditableInput; 