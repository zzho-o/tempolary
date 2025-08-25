# CI/CD 파이프라인 설정 가이드

## 개요

이 프로젝트는 GitHub Actions + docker hub을 사용한 자동화된 CI/CD 파이프라인을 제공합니다.

## 아키텍처

```
GitHub Repository
    ↓ (Push to dev/staging/main)
GitHub Actions
    ↓ (Build & Test)
Docker Registry
    ↓ (Deploy)
Production/Development Environment
```

## 1. GitHub Actions 설정

### 1.1 GitHub Secrets 설정

GitHub 저장소의 Settings > Secrets and variables > Actions에서 다음 시크릿을 설정하세요:

#### Docker Registry 설정
- `REGISTRY_USERNAME`: Docker Registry 사용자명
- `REGISTRY_ACCESS_KEY`: Docker Registry 비밀번호

#### 개발 환경 설정
- `DEV_HOST`: 개발 서버 호스트 (예: dev-server.your-domain.com)
- `DEV_USERNAME`: 개발 서버 SSH 사용자명
- `DEV_SSH_KEY`: 개발 서버 SSH 개인키

#### 프로덕션 환경 설정
- `PROD_HOST`: 프로덕션 서버 호스트
- `PROD_USERNAME`: 프로덕션 서버 SSH 사용자명
- `PROD_SSH_KEY`: 프로덕션 서버 SSH 개인키

## 2. 서버 설정

### 2.1 서버 준비

각 환경 서버에서 다음을 설치하세요:
- Docker

## 3. 환경별 설정

### 3.1 개발 환경 (dev)
- 포트: 3000
- 브랜치: develop

### 3.2 프로덕션 환경 (prod)
- 포트: 3001
- 브랜치: main

## 4. 배포 프로세스

### 4.1 자동 배포
1. `main` 브랜치에 푸시 → 프로덕션 배포
2. `dev` 브랜치에 푸시 → 개발 환경 배포

### 4.2 수동 배포
GitHub Actions에서 수동으로 워크플로우 실행 가능:
1. GitHub 저장소의 Actions 탭으로 이동
2. "CI/CD Pipeline" 워크플로우 선택
3. "Run workflow" 클릭
4. 브랜치 선택 후 실행

## 5. 모니터링 및 로깅

### 5.1 헬스체크
- 엔드포인트: `/api/health`
- 응답 예시:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 3600,
  "environment": "production",
  "version": "1.0.0"
}
```

### 5.2 로그 확인
```bash
# Docker 컨테이너 로그
docker logs lxp-frontend-prod
docker logs lxp-frontend-dev

# GitHub Actions 로그
# GitHub 저장소의 Actions 탭에서 확인
```

## 6. 롤백 절차

### 6.1 자동 롤백
배포 실패 시 자동으로 이전 버전으로 롤백

### 6.2 수동 롤백
1. GitHub 저장소의 Actions 탭으로 이동
2. "CI/CD Pipeline" 워크플로우 선택
3. "Run workflow" 클릭
4. 이전 버전의 커밋 SHA를 사용하여 배포

## 7. 보안 고려사항

### 7.1 컨테이너 보안
- 비root 사용자로 실행
- 최소 권한 원칙 적용
- 정기적인 보안 스캔

### 7.2 네트워크 보안
- 방화벽 설정
- HTTPS 강제 적용
- API 키 및 시크릿 관리

## 8. 트러블슈팅

### 8.1 빌드 실패
1. GitHub Actions 로그 확인
2. 의존성 문제 확인
3. TypeScript 타입 에러 확인

### 8.2 헬스체크 실패
1. 애플리케이션 로그 확인
2. 포트 바인딩 확인
3. 환경 변수 설정 확인

## 9. 성능 최적화

### 9.1 Docker 이미지 최적화
- 멀티스테이지 빌드 사용
- 불필요한 파일 제거
- 레이어 캐싱 활용

### 9.2 배포 속도 개선
- 병렬 빌드 활용

## 10. 알림 설정

### 10.2 이메일 알림
git action 실패시

## 11. 백업 및 복구

### 11.1 데이터 백업
- Docker 볼륨 백업
- 설정 파일 백업
- 로그 파일 백업

### 11.2 재해 복구 - 구상중
- 멀티 리전 배포
- 자동 페일오버 설정
- 정기적인 복구 테스트 