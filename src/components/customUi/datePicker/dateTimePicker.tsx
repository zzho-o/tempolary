"use client";

import { format } from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";
import { InputCalendarIcon, InputClockIcon } from "@/common/icons";

interface LxpDateTimePickerProps {
    date?: Date | undefined;
    setDate?: React.Dispatch<React.SetStateAction<Date>>;
    error?: string;
}

export function LxpDateTimePicker({ date, setDate, error }: LxpDateTimePickerProps) {
    const [isDateOpen, setIsDateOpen] = useState(false);
    const [isTimeOpen, setIsTimeOpen] = useState(false);
    const getMeridiem = (d: Date) => (d.getHours() >= 12 ? "PM" : "AM");
    const to12Hour = (h24: number) => {
        const h = h24 % 12;
        return h === 0 ? 12 : h;
    };
    const to24Hour = (h12: number, meridiem: "AM" | "PM") =>
        meridiem === "AM" ? (h12 === 12 ? 0 : h12) : (h12 === 12 ? 12 : h12 + 12);

    function handleDateSelect(selectedDate: Date | undefined) {
        if (!selectedDate) return;
        setDate?.(prev => {
            const next = new Date(selectedDate);
            if (prev) {
                next.setHours(
                    prev.getHours(),
                    prev.getMinutes(),
                    prev.getSeconds(),
                    prev.getMilliseconds()
                );
            }
            return next;
        });
        setIsDateOpen(false);
    }

    function handleTimeChange(type: "hour" | "minute" | "meridiem", value: string) {
        const currentDate = date || new Date();
        const newDate = new Date(currentDate);

        if (type === "hour") {
            const hour12 = parseInt(value, 10);
            const currentMeridiem: "AM" | "PM" = getMeridiem(currentDate) as "AM" | "PM";
            const hour24 = to24Hour(hour12, currentMeridiem);
            newDate.setHours(hour24);
        } else if (type === "minute") {
            newDate.setMinutes(parseInt(value, 10));
        } else if (type === "meridiem") {
            const targetMeridiem = value as "AM" | "PM";
            const currentHour24 = currentDate.getHours();
            const hour12 = to12Hour(currentHour24);
            const hour24 = to24Hour(hour12, targetMeridiem);
            newDate.setHours(hour24);
        }

        setDate?.(newDate);
        if (type === "minute") {
            setIsTimeOpen(false);
        }
    }

    return (
        <div className="flex w-full gap-2">
            {/* Date input + popover */}
            <Popover open={isDateOpen} onOpenChange={setIsDateOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline_grey"
                        className={cn(
                            "flex-4 text-left font-normal justify-between",
                            !date && "text-muted-foreground",
                            error && "border-red-500"
                        )}
                    >
                        <span>
                            {date ? (
                                format(date, "yyyy.MM.dd")
                            ) : (
                                <span>YYYY.MM.DD</span>
                            )}
                        </span>
                        <InputCalendarIcon fill="#46474C" width={20} height={20} />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 z-[1000]" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateSelect}
                        initialFocus
                    />
                </PopoverContent>
            </Popover>

            {/* Time input + popover */}
            <Popover open={isTimeOpen} onOpenChange={setIsTimeOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant={"outline_grey"}
                        className={cn(
                            "flex-3 pr-[10px] text-left font-normal justify-between",
                            !date && "text-muted-foreground",
                            error && "border-red-500"
                        )}
                    >
                        <span>
                            {date ? (
                                format(date, "hh:mm a")
                            ) : (
                                <span>hh:mm AM</span>
                            )}
                        </span>
                        <InputClockIcon fill="#46474C" width={20} height={20} />
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className="w-[auto] p-2 z-[1000] overscroll-contain mr-6"
                    align="start"
                    onWheelCapture={(e) => {
                        e.stopPropagation();
                    }}
                    onTouchMoveCapture={(e) => {
                        e.stopPropagation();
                    }}
                >
                    <div
                        className="flex flex-row h-[250px] lg:h-[300px] gap-2 overscroll-contain"
                        onWheelCapture={(e) => {
                            e.stopPropagation();
                        }}
                        onTouchMoveCapture={(e) => {
                            e.stopPropagation();
                        }}
                    >
                        {/* AM/PM selector */}
                        <div className="flex flex-col p-2 gap-2">
                            {(["AM", "PM"] as const).map((m) => (
                                <Button
                                    key={m}
                                    size="sm"
                                    variant={date && getMeridiem(date) === m ? "default" : "ghost"}
                                    className="w-full lg:w-full"
                                    onClick={() => handleTimeChange("meridiem", m)}
                                >
                                    {m}
                                </Button>
                            ))}
                        </div>
                        <ScrollArea className="w-auto lg:w-auto overscroll-contain" scrollHideDelay={0}
                            onWheelCapture={(e) => {
                                e.stopPropagation();
                            }}
                            onTouchMoveCapture={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            <div className="flex flex-col p-2">
                                {Array.from({ length: 12 }, (_, i) => i + 1).map((hour12) => (
                                    <Button
                                        key={hour12}
                                        size="icon"
                                        variant={
                                            date && to12Hour(date.getHours()) === hour12
                                                ? "default"
                                                : "ghost"
                                        }
                                        className="w-[30px] lg:w-full shrink-0 aspect-square"
                                        onClick={() =>
                                            handleTimeChange("hour", hour12.toString())
                                        }
                                    >
                                        {hour12}
                                    </Button>
                                ))}
                            </div>
                        </ScrollArea>
                        <ScrollArea className="w-auto lg:w-auto overscroll-contain"
                            onWheelCapture={(e) => {
                                e.stopPropagation();
                            }}
                            onTouchMoveCapture={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            <div className="flex flex-col p-2">
                                {Array.from({ length: 60 }, (_, i) => i).map(
                                    (minute) => (
                                        <Button
                                            key={minute}
                                            size="icon"
                                            variant={
                                                date && date.getMinutes() === minute
                                                    ? "default"
                                                    : "ghost"
                                            }
                                            className="w-full shrink-0 aspect-square"
                                            onClick={() =>
                                                handleTimeChange("minute", minute.toString())
                                            }
                                        >
                                            {minute.toString().padStart(2, "0")}
                                        </Button>
                                    )
                                )}
                            </div>
                        </ScrollArea>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
}