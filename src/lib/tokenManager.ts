import { AuthTokensDto } from "@/api/auth";

// 토큰 저장소 키
const REFRESH_TOKEN_KEY = "refresh_token";
const ACCESS_TOKEN_KEY = "access_token";

// JWT 페이로드 타입 정의
interface JWTPayload {
  exp: number;
  iat?: number;
  sub?: string;
  [key: string]: unknown;
}

class TokenManager {
  private refreshToken: string | null = null;
  private _isAuthenticated: boolean = false;
  private lastAuthCheck: number = 0;
  private authCheckInterval: number = 1000 * 60; // 1분마다 체크
  private isClient: boolean = false;

  constructor() {
    // 클라이언트 환경에서만 초기화
    if (typeof window !== 'undefined') {
      this.isClient = true;
      // 페이지 새로고침 시 토큰들 복원
      this.refreshToken = this.getRefreshTokenFromStorage();
      // 초기 인증 상태 설정
      this._isAuthenticated = this.performAuthCheck();
    }
  }

  /**
   * 토큰 저장
   * @param tokens - accessToken과 refreshToken
   */
  setTokens(tokens: AuthTokensDto): void {
    this.refreshToken = tokens.refreshToken;
    
    // accessToken은 sessionStorage에, refreshToken은 localStorage에 저장
    this.saveAccessTokenToStorage(tokens.accessToken);
    this.saveRefreshTokenToStorage(tokens.refreshToken);
    
    // 인증 상태 업데이트
    this._isAuthenticated = true;
    if (this.isClient) {
      this.lastAuthCheck = Date.now();
    }
  }

  /**
   * Access Token 가져오기 (sessionStorage에서)
   */
  getAccessToken(): string | null {
    return this.getAccessTokenFromStorage();
  }

  /**
   * JWT에서 role 정보 가져오기
   */
  getRole(): string | null {
    const accessToken = this.getAccessToken();
    if (!accessToken) return null;
    
    try {
      const payload = this.decodeJWT(accessToken);
      return payload.role as string || null;
    } catch {
      return null;
    }
  }

  /**
   * Refresh Token 가져오기
   */
  getRefreshToken(): string | null {
    return this.refreshToken;
  }

  /**
   * 토큰 삭제 (로그아웃)
   */
  clearTokens(): void {
    this.refreshToken = null;
    
    // sessionStorage와 localStorage에서 토큰들 삭제
    this.removeAccessTokenFromStorage();
    this.removeRefreshTokenFromStorage();
    
    // 인증 상태 업데이트
    this._isAuthenticated = false;
    if (this.isClient) {
      this.lastAuthCheck = Date.now();
    }
  }

  /**
   * Access Token 유효성 검사
   */
  isAccessTokenValid(): boolean {
    const accessToken = this.getAccessToken();
    if (!accessToken) return false;
    
    try {
      const payload = this.decodeJWT(accessToken);
      const currentTime = Date.now() / 1000;
      
      // 토큰 만료 시간 확인
      return payload.exp > currentTime;
    } catch {
      return false;
    }
  }

  /**
   * Refresh Token 유효성 검사
   */
  isRefreshTokenValid(): boolean {
    if (!this.refreshToken) return false;
    
    try {
      const payload = this.decodeJWT(this.refreshToken);
      const currentTime = Date.now() / 1000;
      
      // 토큰 만료 시간 확인
      return payload.exp > currentTime;
    } catch {
      return false;
    }
  }

  /**
   * 로그인 상태 확인 (캐싱된 결과 사용)
   */
  isAuthenticated(): boolean {
    // 서버 환경에서는 항상 false 반환
    if (!this.isClient) {
      return false;
    }

    const now = Date.now();
    
    // 최근에 체크했다면 캐싱된 결과 반환
    if (now - this.lastAuthCheck < this.authCheckInterval) {
      return this._isAuthenticated;
    }
    
    // 일정 시간이 지났다면 다시 체크
    this._isAuthenticated = this.performAuthCheck();
    this.lastAuthCheck = now;
    
    return this._isAuthenticated;
  }

  /**
   * 실제 인증 상태 체크 (내부 메서드)
   */
  private performAuthCheck(): boolean {
    return this.isAccessTokenValid() && this.isRefreshTokenValid();
  }

  /**
   * Access Token 만료 임박 여부 확인 (5분 이내)
   */
  shouldRefreshToken(): boolean {
    const accessToken = this.getAccessToken();
    if (!accessToken) return false;
    
    try {
      const payload = this.decodeJWT(accessToken);
      const currentTime = Date.now() / 1000;
      const fiveMinutes = 5 * 60;
      
      return payload.exp - currentTime < fiveMinutes;
    } catch {
      return false;
    }
  }

  /**
   * JWT 토큰 디코딩
   */
  private decodeJWT(token: string): JWTPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT token');
    }

    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded) as JWTPayload;
  }

  /**
   * localStorage에 refreshToken 저장
   */
  private saveRefreshTokenToStorage(token: string): void {
    if (!this.isClient) {
      return;
    }
    
    try {
      localStorage.setItem(REFRESH_TOKEN_KEY, token);
    } catch (error) {
      console.error('Failed to save refresh token:', error);
    }
  }

  /**
   * localStorage에서 refreshToken 가져오기
   */
  private getRefreshTokenFromStorage(): string | null {
    if (!this.isClient) {
      return null;
    }
    
    try {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to get refresh token:', error);
      return null;
    }
  }

  /**
   * localStorage에서 refreshToken 삭제
   */
  private removeRefreshTokenFromStorage(): void {
    if (!this.isClient) {
      return;
    }
    
    try {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to remove refresh token:', error);
    }
  }

  /**
   * sessionStorage에 accessToken 저장
   */
  private saveAccessTokenToStorage(token: string): void {
    if (!this.isClient) {
      return;
    }
    
    try {
      sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
    } catch (error) {
      console.error('Failed to save access token:', error);
    }
  }

  /**
   * sessionStorage에서 accessToken 가져오기
   */
  private getAccessTokenFromStorage(): string | null {
    if (!this.isClient) {
      return null;
    }
    
    try {
      return sessionStorage.getItem(ACCESS_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to get access token:', error);
      return null;
    }
  }

  /**
   * sessionStorage에서 accessToken 삭제
   */
  private removeAccessTokenFromStorage(): void {
    if (!this.isClient) {
      return;
    }
    
    try {
      sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    } catch (error) {
      console.error('Failed to remove access token:', error);
    }
  }
}

// 싱글톤 인스턴스 생성
export const  tokenManager = new TokenManager(); 