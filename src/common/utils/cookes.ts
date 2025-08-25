/* eslint-disable @typescript-eslint/no-explicit-any */
import { Cookies } from "react-cookie";
import { cookieKey } from "../const/cookieKey";

const cookies = new Cookies();
export const setCookie = (name: string, value: string | null, options: any) => cookies.set(name, value, options);
export const getCookie = (name: string) => cookies.get(name);
export const removeCookie = (name: string, options?: any) => cookies.remove(name, options);
export const clearCookie = () => {
    Object.values(cookieKey).forEach((key: string) => {
        console.log(key);
        removeCookie(key, {
            expires: new Date(0),
            path: "/",
            domain: process.env.NEXT_PUBLIC_BASE_DOMAIN || "localhost",
            secure: true,
            sameSite: "none",
        });
    });
}

// 파놉토 관련 쿠키 정리 함수
export const clearPanoptoCookies = () => {
    
    // 파놉토 도메인의 쿠키도 정리
    if (typeof document !== 'undefined') {
        const panoptoDomains = [
            '.panopto.com',
            'apac-3.ap.panopto.com',
            'localhost'
        ];
        
        const panoptoCookieNames = [
            '.ASPXAUTH',
            'csrfToken',
            'sandboxCookie',
            'UserSettings',
        ];
        
        panoptoDomains.forEach(domain => {
            panoptoCookieNames.forEach(cookieName => {
                document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`;
            });
        });
        
        // 파놉토 관련 iframe 제거
        const panoptoIframes = document.querySelectorAll('iframe[src*="panopto"]');
        panoptoIframes.forEach(iframe => {
            iframe.remove();
        });
        
        // 로컬 스토리지와 세션 스토리지에서 파놉토 관련 데이터 정리
        if (typeof window !== 'undefined') {
            const panoptoStorageKeys = [
                'panoptoUserToken',
                'panoptoSessionId',
                'panoptoAuthToken',
                'panoptoUserId'
            ];
            
            panoptoStorageKeys.forEach(key => {
                localStorage.removeItem(key);
                sessionStorage.removeItem(key);
            });
        }
    }
}