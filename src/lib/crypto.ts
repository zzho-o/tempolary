// const CRYPTO_KEY = process.env.NEXT_PUBLIC_CRYPTO_KEY || 'LXP_SECURE_STORAGE_KEY';

export const encryptData = (data: string): string => {
  try {
    // 데이터를 문자열로 변환
    const jsonString = JSON.stringify(data);
    
    // Base64 인코딩을 사용한 간단한 암호화
    const encrypted = btoa(encodeURIComponent(jsonString));
    
    return encrypted;
  } catch (error) {
    console.error('암호화 중 오류 발생:', error);
    return '';
  }
};

export const decryptData = (encryptedData: string): string | null => {
  try {
    // Base64 디코딩 및 복호화
    const decrypted = decodeURIComponent(atob(encryptedData));
    
    // JSON 파싱
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('복호화 중 오류 발생:', error);
    return null;
  }
}; 