import { Input } from "@/components/ui/input";
import { useEffect, useRef } from "react";

interface PhoneInputProps {
  phone?: string;
  onChange: (phone: string) => void;
}

export default function PhoneInput({ phone, onChange }: PhoneInputProps) {
  const inputRef1 = useRef<HTMLInputElement>(null);
  const inputRef2 = useRef<HTMLInputElement>(null);
  const inputRef3 = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phone && phone.length > 0) {
      inputRef1.current!.value = phone.slice(0, 3);
      inputRef2.current!.value = phone.slice(3, 7);
      inputRef3.current!.value = phone.slice(7, 11);
    }
  }, [phone]);

  const handleChange = () => {
    if (onChange) {
      onChange(inputRef1.current!.value + inputRef2.current!.value + inputRef3.current!.value);
    }
  }


  const maxLengthCheck = (
    e: React.FormEvent<HTMLInputElement>,
    maxLength: number,
    prevTarget?: React.RefObject<HTMLInputElement | null>,
    nextTarget?: React.RefObject<HTMLInputElement | null>,
  ) => {
    const target = e.currentTarget;
    if (target.value.length >= maxLength) {
      target.value = target.value.slice(0, maxLength);
      if (nextTarget) {
        nextTarget.current?.focus();
      }
    }
    if (target.value.length === 0) {
      if (prevTarget) {
        prevTarget.current?.focus();
      }
    }

    handleChange();
  }

  const Separator = () => {
    return (
      <div className="w-[10px] h-[1px] bg-semantic-line-opaque-secondary mx-[10px]" />
    )
  }

  return (
    <div className="flex flex-row items-center">
      {/* input 기본 속성 제거 */}
      <Input type="number"
        ref={inputRef1}
        onInput={(e) => maxLengthCheck(e, 3, undefined, inputRef2)}
        className="w-[125px] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <Separator />
      <Input type="number"
        ref={inputRef2}
        onInput={(e) => maxLengthCheck(e, 4, inputRef1, inputRef3)}
        className="w-[125px] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <Separator />
      <Input type="number"
        ref={inputRef3}
        onInput={(e) => maxLengthCheck(e, 4, inputRef2, undefined)}
        className="w-[125px] appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  )
}