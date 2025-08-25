import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

import axios from 'axios';
import { toast } from 'sonner';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

type GetPreSignedUrlFn = (filename: string, contentType: string) => Promise<{
  preSignedUrl: string;
  key: string;
  url: string;
}>;

export const uploadImageToS3 = async (
  file: File,
  getPreSignedUrl: GetPreSignedUrlFn
) => {
  try {
    const res = await getPreSignedUrl(file.name, file.type);
    const url = res.preSignedUrl;

    if (res.preSignedUrl) {
      try {
        const response = await axios.put<{ status: number }>(url, file, {
          headers: {
            "Content-Type": file.type,
            "x-amz-acl": "public-read"
          },
        });

        if (response.status === 200) {
          return res;
        }
      } catch (error) {
        console.error(error);
        toast.error("이미지 업로드 실패");
        return Promise.reject(error);
      }
    }

    toast.error("이미지 업로드 실패");
    return Promise.reject();
  } catch (error) {
    toast.error("이미지 업로드 실패");
    return Promise.reject(error);
  }
};
