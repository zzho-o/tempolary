'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-[calc(100vh-100px)] w-full items-center justify-center p-4">
      <Card className="w-full max-w-md p-6 text-center">
        <h2 className="mb-4 text-2xl font-bold">문제가 발생했습니다</h2>
        <p className="mb-6 text-gray-600">
          {error.message || '예기치 않은 오류가 발생했습니다. 다시 시도해주세요.'}
        </p>
        <div className="flex justify-center gap-4">
          <Button
            onClick={() => window.location.href = '/'}
            variant="outline"
          >
            홈으로 이동
          </Button>
          <Button
            onClick={() => reset()}
            variant="default"
          >
            다시 시도
          </Button>
        </div>
      </Card>
    </div>
  );
} 