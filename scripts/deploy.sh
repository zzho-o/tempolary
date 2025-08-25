#!/bin/bash

# 배포 스크립트
# 사용법: ./scripts/deploy.sh [environment] [image_tag]

set -e

# 환경 변수 설정
ENVIRONMENT=${1:-dev}
IMAGE_TAG=${2:-latest}
REGISTRY="linus-lxp-dev.ncr.gov-ntruss.com"
IMAGE_NAME="your-org/lxp-FE"

# 환경별 설정
case $ENVIRONMENT in
  "dev")
    CONTAINER_NAME="lxp-frontend-dev"
    PORT="3000"
    ;;
  "staging")
    CONTAINER_NAME="lxp-frontend-staging"
    PORT="3001"
    ;;
  "prod")
    CONTAINER_NAME="lxp-frontend-prod"
    PORT="3002"
    ;;
  *)
    echo "잘못된 환경입니다. 사용법: $0 [dev|staging|prod] [image_tag]"
    exit 1
    ;;
esac

echo "🚀 $ENVIRONMENT 환경에 배포를 시작합니다..."
echo "이미지: $REGISTRY/$IMAGE_NAME:$IMAGE_TAG"
echo "컨테이너: $CONTAINER_NAME"
echo "포트: $PORT"

# Docker 네트워크 생성 (없는 경우)
echo "📡 Docker 네트워크 확인 중..."
docker network create lxp-network || true

# Docker 이미지 풀
echo "📥 Docker 이미지를 다운로드 중..."
docker pull $REGISTRY/$IMAGE_NAME:$IMAGE_TAG

# 기존 컨테이너 중지 및 제거
echo "🛑 기존 컨테이너를 중지 중..."
docker stop $CONTAINER_NAME || true
docker rm $CONTAINER_NAME || true

# 새 컨테이너 실행
echo "▶️ 새 컨테이너를 시작 중..."
docker run -d \
  --name $CONTAINER_NAME \
  --network lxp-network \
  -p $PORT:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  --restart unless-stopped \
  --health-cmd="curl -f http://localhost:3000/api/health || exit 1" \
  --health-interval=30s \
  --health-timeout=10s \
  --health-retries=3 \
  $REGISTRY/$IMAGE_NAME:$IMAGE_TAG

# 헬스체크
echo "🏥 헬스체크 중..."
sleep 10
if curl -f http://localhost:$PORT/api/health; then
  echo "✅ 배포 성공! 애플리케이션이 정상적으로 실행 중입니다."
else
  echo "❌ 배포 실패! 헬스체크에 실패했습니다."
  exit 1
fi

# 오래된 이미지 정리
echo "🧹 오래된 이미지를 정리 중..."
docker image prune -f

echo "🎉 $ENVIRONMENT 환경 배포가 완료되었습니다!"
echo "🌐 애플리케이션 URL: http://localhost:$PORT" 