"use client";
import { cookieKey } from "@/common/const/cookieKey";
import { setCookie, getCookie } from "@/common/utils/cookes";
import { tokenManager } from "@/lib/tokenManager";
import { useEffect, useRef } from "react";

export const PanoptoAuth = () => {
    const hasExecuted = useRef(false);

    useEffect(() => {
        // 이미 실행되었거나 파놉토 토큰이 이미 존재하면 실행하지 않음
        if (hasExecuted.current || getCookie(cookieKey.panoptoToken)) {
            return;
        }
        
        hasExecuted.current = true;
        const TARGET = "http://localhost:8080/api/v1/saml/panopto/redirect";
        const PANOPTHO_REDIRECTG_URL = "https://apac-3.ap.panopto.com/Panopto/Pages/Home.aspx";
        const PANOPTO_USER_TOKEN_COOKIE = cookieKey.panoptoToken;
        const PANOPTO_REDIRECT_URL_COOKIE = cookieKey.panoptoDestination;

        const commonOptions = {
            path: "/",
            sameSite: "none",
            secure: true,
            domain: process.env.NEXT_PUBLIC_BASE_DOMAIN || "localhost",
        }
        
        
        const accessToken = tokenManager.getAccessToken();
        setCookie(PANOPTO_USER_TOKEN_COOKIE, accessToken, commonOptions);
        setCookie(PANOPTO_REDIRECT_URL_COOKIE, PANOPTHO_REDIRECTG_URL, commonOptions);
        try {
            // 숨겨진 iframe을 사용하여 백그라운드에서 요청
            const iframe = document.createElement('iframe');
            iframe.style.display = 'none';
            iframe.style.position = 'absolute';
            iframe.style.left = '-9999px';
            iframe.style.top = '-9999px';
            iframe.src = TARGET;
    
            // iframe 로드 완료 후 제거
            iframe.onload = () => {
                console.log(`✅ iframe 로드 완료: ${TARGET}`);
                setTimeout(() => {
                    document.body.removeChild(iframe);
                }, 1000);
            };
    
            iframe.onerror = () => {
                console.log(`❌ iframe 로드 실패: ${TARGET}`);
                document.body.removeChild(iframe);
            };
    
            document.body.appendChild(iframe);
            console.log(`🔄 숨겨진 iframe으로 요청 시작: ${TARGET}`);
        } catch (e) {
            if (e) {
                console.log(`❌ HTTP ${e}`);
                console.log(String(e || ""));
            } else {
                console.log(`❌ 네트워크/CORS 에러: ${e}`);
            }
        }
    }, []);

    
    return <></>;
};