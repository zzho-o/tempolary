// 로그인 요청 타입
export interface LoginReqDto {
  username: string;
  password: string;
}

// 로그인 응답 타입
export interface LoginResDto {
  accessToken: string;
  refreshToken: string;
  username: string;
  role: string;
}

// 토큰 정보 타입
export interface AuthTokensDto {
  accessToken: string;
  refreshToken: string;
}

// 사용자 인증 상태 타입
export interface AuthUserDto {
  name: string;
  role: string;
  isAuthenticated: boolean;
}


// oauth
export interface OauthRoleResDto {
  name: string; // 사용자 이름
  roleId: string; // 사용자 권한 id
  roleName: string; // 사용자 권한 이름
  organizationName: string; // 조직 이름
  subjectName: string; // 학과
}