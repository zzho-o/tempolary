/* eslint-disable @typescript-eslint/no-explicit-any */
import { cookieKey } from "@/common/const/cookieKey";
import { tokenManager } from "@/lib/tokenManager";
import { setCookie } from "./cookes";

export function gotoCanvas(destination?: string) {
  const accessToken = tokenManager.getAccessToken();
  const des = destination ? `${destination}` : `/`;

  const common = {
    path: "/",
    maxAge: 2 * 60 * 60, // 2h
    secure: true,
    sameSite: "none",
    domain: process.env.NEXT_PUBLIC_BASE_DOMAIN || "localhost",
  };

  // Canvas 관련 쿠키 설정
  setCookie(
    cookieKey.canvasToken,
    encodeURIComponent(accessToken || ""),
    common
  );
  
  setCookie(
    cookieKey.canvasDestination,
    encodeURIComponent(des),
    common
  );

  setTimeout(() => {
    window.location.href = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/saml/redirect`;
  }, 100);

  // window.location.href = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/saml/redirect`;
}

