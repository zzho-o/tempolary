"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { popupApi, PopupDetailResDto, PopupOpenType, PopupResDto, PopupType, PopupCloseType } from "@/api/popup";
import parse from "html-react-parser";

type PopupWithDetail = PopupDetailResDto & { open: boolean };

function getEndOfToday(): number {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end.getTime();
}

const FOREVER_KEY = (id: string) => `popup:hidden:forever:${id}`;
const UNTIL_KEY = (id: string) => `popup:hidden:until:${id}`;

function isHidden(id: string): boolean {
  if (typeof window === "undefined") return false;
  const forever = localStorage.getItem(FOREVER_KEY(id));
  if (forever === "true") return true;
  const until = localStorage.getItem(UNTIL_KEY(id));
  if (!until) return false;
  const untilMs = Number(until);
  return Number.isFinite(untilMs) && Date.now() < untilMs;
}

function hideForToday(id: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(UNTIL_KEY(id), String(getEndOfToday()));
}

function hideForever(id: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(FOREVER_KEY(id), "true");
}

function normalizeIsUsed(value: PopupResDto["isUsed"]): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value === "사용" || value.toLowerCase() === "true";
  return false;
}

export default function PopupManager() {
  const [popups, setPopups] = useState<PopupWithDetail[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  // 모바일 감지
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);

    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const { data: listData } = useQuery({
    queryKey: ["popup:list:for-display"],
    queryFn: () => popupApi.getPopup({ limit: 50, page: 1, sortType: "CREATED_AT" }),
    staleTime: 60_000,
  });

  const visibleListItems = useMemo(() => {
    const items = listData?.items ?? [];
    return items.filter((item) => normalizeIsUsed(item.isUsed));
  }, [listData]);

  useEffect(() => {
    let cancelled = false;
    async function fetchDetails() {
      if (visibleListItems.length === 0) {
        setPopups([]);
        return;
      }
      // fetch details in parallel
      const details = await Promise.all(visibleListItems.map((i) => popupApi.getPopupDetail(i.id)));
      if (cancelled) return;

      // filter by openType/date and local hidden state
      const now = Date.now();
      const filtered = details.filter((d) => {
        if (isHidden(d.id)) return false;
        if (d.openType === PopupOpenType.NEVER) return false;
        if (d.openType === PopupOpenType.ALWAYS) return true;
        if (d.openType === PopupOpenType.PERIOD) {
          const start = d.startDate ? new Date(d.startDate).getTime() : -Infinity;
          const end = d.endDate ? new Date(d.endDate).getTime() : Infinity;
          return now >= start && now <= end;
        }
        return false;
      });

      setPopups(filtered.map((d) => ({ ...d, open: true })));
    }
    fetchDetails();
    return () => {
      cancelled = true;
    };
  }, [visibleListItems]);

  const handleClose = (id: string) => {
    setPopups((prev) => prev.map((p) => (p.id === id ? { ...p, open: false } : p)));
  };

  const handleHideToday = (id: string) => {
    hideForToday(id);
    handleClose(id);
  };

  const handleHideForever = (id: string) => {
    hideForever(id);
    handleClose(id);
  };

  const anyOpen = popups.some((p) => p.open);
  useEffect(() => {
    if (anyOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [anyOpen]);

  if (!anyOpen) return null;

  return (
    <>
      {/* Global overlay that stays while any popup is open */}
      <div className="fixed inset-0 bg-black/50 z-[60]" />

      {popups.map((popup, index) => {
        if (!popup.open) return null;

        const widthClass = isMobile ? "w-[90vw] max-w-[400px]" : "w-[min(92vw,420px)]";
        const labelId = `pm-title-${popup.id}`;

        // 데스크톱: 고정된 팝업 크기로 계산
        if (!isMobile) {
          const popupWidth = 420; // 고정 너비
          const popupHeight = 452; // 고정 높이
          const margin = 8; // 팝업 간 여백

          // 한 줄에 들어갈 수 있는 팝업 개수 계산
          const popupsPerRow = Math.floor((window.innerWidth - margin) / (popupWidth + margin));
          const row = Math.floor(index / popupsPerRow);
          const col = index % popupsPerRow;

          const topOffset = margin + row * (popupHeight + margin);
          const leftOffset = margin + col * (popupWidth + margin);

          return (
            <div
              key={popup.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby={labelId}
              className={`fixed p-[24px] rounded-[20px] bg-white ${widthClass} h-[452px] shadow-[0px_6px_12px_rgba(0,0,0,0.12),0px_4px_8px_rgba(0,0,0,0.08),0px_0px_4px_rgba(0,0,0,0.08)] z-[61] overflow-y-auto`}
              style={{
                top: `${topOffset}px`,
                left: `${leftOffset}px`,
              }}>
              <div className="flex flex-col h-full">
                <div className="px-[0px] pt-[0px] w-full flex items-center justify-center flex-shrink-0">
                  <h2 id={labelId} className="heading2-bold">
                    {popup.title}
                  </h2>
                </div>
                <div className="py-[16px] overflow-auto flex-1">
                  {popup.type === PopupType.IMAGE && popup.file?.fileUrl ? (
                    <div className="flex justify-center items-center h-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={popup.file.fileUrl} alt={popup.title} className="h-full rounded" />
                    </div>
                  ) : (
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: popup.content || "" }} />
                  )}
                </div>
                <div className="flex justify-between gap-2 body2-normal-bold w-full flex-shrink-0">
                  {popup.closeType === PopupCloseType.ONE_DAY && (
                    <button
                      className="flex-1 text-semantic-label-alternative bg-semantic-fill-strong rounded-[6px] px-[14px] py-[7px]"
                      onClick={() => handleHideToday(popup.id)}>
                      오늘 하루 보지 않기
                    </button>
                  )}
                  {popup.closeType === PopupCloseType.FOREVER && (
                    <button
                      className="flex-1 text-semantic-label-alternative bg-semantic-fill-strong rounded-[6px] px-[14px] py-[7px]"
                      onClick={() => handleHideForever(popup.id)}>
                      다시 열지 않음
                    </button>
                  )}
                  <button className="flex-1 text-white bg-hy-blue rounded-[6px] px-[14px] py-[7px]" onClick={() => handleClose(popup.id)}>
                    닫기
                  </button>
                </div>
              </div>
            </div>
          );
        }

        // 모바일
        return (
          <div
            key={popup.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelId}
            className={`fixed p-[24px] rounded-[20px] bg-white ${widthClass} max-h-[80vh] shadow-[0px_6px_12px_rgba(0,0,0,0.12),0px_4px_8px_rgba(0,0,0,0.08),0px_0px_4px_rgba(0,0,0,0.08)] z-[61] flex flex-col`}
            style={{
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}>
            <div className="flex flex-col h-full">
              <div className="px-[0px] pt-[0px] w-full flex items-center justify-center flex-shrink-0">
                <h2 id={labelId} className="heading2-bold">
                  {popup.title}
                </h2>
              </div>
              <div className="py-[16px] overflow-y-auto flex-1 min-h-0">
                {popup.type === PopupType.IMAGE && popup.file?.fileUrl ? (
                  <img src={popup.file.fileUrl} alt={popup.title} className="rounded max-w-full h-auto" />
                ) : (
                  <div className="prose max-w-none">{popup.content ? parse(popup.content) : null}</div>
                )}
              </div>
              <div className="flex justify-between gap-2 body2-normal-bold w-full flex-shrink-0 mt-auto">
                {popup.closeType === PopupCloseType.ONE_DAY && (
                  <button
                    className="flex-1 text-semantic-label-alternative bg-semantic-fill-strong rounded-[6px] px-[14px] py-[7px]"
                    onClick={() => handleHideToday(popup.id)}>
                    오늘 하루 보지 않기
                  </button>
                )}
                {popup.closeType === PopupCloseType.FOREVER && (
                  <button
                    className="flex-1 text-semantic-label-alternative bg-semantic-fill-strong rounded-[6px] px-[14px] py-[7px]"
                    onClick={() => handleHideForever(popup.id)}>
                    다시 열지 않음
                  </button>
                )}
                <button className="flex-1 text-white bg-hy-blue rounded-[6px] px-[14px] py-[7px]" onClick={() => handleClose(popup.id)}>
                  닫기
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
