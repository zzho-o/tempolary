import { learningJournalAPI } from "@/api/learning_journal/api";
import { personalGroupAPI } from "@/api/personal_group/api";

/**
 * S3에 파일 업로드 (Learning Journal용)
 * @param file 업로드할 파일
 * @returns 업로드된 파일의 정보 (url, key)
 */
export const uploadFileToS3 = async (file: File): Promise<{ url: string; key: string }> => {
  try {
    // 1. Pre-signed URL 발급
    const preSignedUrlResponse = await learningJournalAPI.getFileUploadPreSignedUrl(file.name, file.type);

    const { preSignedUrl, url, key, method, contentType } = preSignedUrlResponse;

    // 2. Pre-signed URL에서 x-amz-acl 값 파싱
    const urlParams = new URLSearchParams(preSignedUrl.split("?")[1]);
    const xAmzAcl = urlParams.get("x-amz-acl");

    // 3. Pre-signed URL을 사용하여 파일 업로드
    const uploadResponse = await fetch(preSignedUrl, {
      method: method,
      body: file,
      headers: {
        "Content-Type": contentType,
        ...(xAmzAcl && { "x-amz-acl": xAmzAcl }),
      },
    });

    if (!uploadResponse.ok) {
      throw new Error(`파일 업로드 실패: ${uploadResponse.statusText}`);
    }

    return { url, key };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error("파일 업로드에 실패했습니다.");
    }
  }
};

/**
 * 여러 파일을 S3에 업로드 (Learning Journal용)
 * @param files 업로드할 파일 배열
 * @returns 업로드된 파일들의 정보 배열
 */
export const uploadMultipleFilesToS3 = async (files: File[]): Promise<Array<{ url: string; key: string }>> => {
  const uploadPromises = files.map((file) => uploadFileToS3(file));
  return Promise.all(uploadPromises);
};

/**
 * Personal Group용 S3에 파일 업로드
 * @param file 업로드할 파일
 * @returns 업로드된 파일의 정보 (url, key)
 */
export const uploadFileToPersonalGroup = async (file: File): Promise<{ url: string; key: string }> => {
  try {
    console.log("Personal Group 파일 업로드 시작:", file.name, file.type);

    // 1. Pre-signed URL 발급
    const preSignedUrlResponse = await personalGroupAPI.getFileUploadPreSignedUrl(file.name, file.type);
    console.log("Pre-signed URL 발급 성공:", preSignedUrlResponse);

    const { preSignedUrl, url, key, method, contentType } = preSignedUrlResponse;

    // 2. Pre-signed URL에서 x-amz-acl 값 파싱
    const urlParams = new URLSearchParams(preSignedUrl.split("?")[1]);
    const xAmzAcl = urlParams.get("x-amz-acl");

    // 3. Pre-signed URL을 사용하여 파일 업로드
    const uploadResponse = await fetch(preSignedUrl, {
      method: method,
      body: file,
      headers: {
        "Content-Type": contentType,
        ...(xAmzAcl && { "x-amz-acl": xAmzAcl }),
      },
    });

    if (!uploadResponse.ok) {
      throw new Error(`파일 업로드 실패: ${uploadResponse.statusText}`);
    }

    console.log("Personal Group 파일 업로드 완료:", { url, key });
    return { url, key };
  } catch (error) {
    console.error("Personal Group 파일 업로드 실패:", error);
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error("파일 업로드에 실패했습니다.");
    }
  }
};

/**
 * Personal Group용 여러 파일을 S3에 업로드
 * @param files 업로드할 파일 배열
 * @returns 업로드된 파일들의 정보 배열
 */
export const uploadMultipleFilesToPersonalGroup = async (files: File[]): Promise<Array<{ url: string; key: string }>> => {
  console.log("Personal Group 다중 파일 업로드 시작:", files.length, "개 파일");
  const uploadPromises = files.map((file) => uploadFileToPersonalGroup(file));
  const results = await Promise.all(uploadPromises);
  console.log("Personal Group 다중 파일 업로드 완료:", results.length, "개 파일");
  return results;
};
