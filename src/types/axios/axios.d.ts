/* eslint-disable @typescript-eslint/no-explicit-any */
// https://stackoverflow.com/questions/65678916/typescript-how-to-change-type-of-axios-response-when-modified-interceptor-to-r
import { AxiosRequestConfig, AxiosResponse } from 'axios'
import { ApiResponse } from '@/api/dto/common/common';

declare module 'axios' {
  export interface CustomAxiosInstance extends AxiosInstance {
    get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
    delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
    post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
    put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
    patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
  }

  // 기본 AxiosInstance는 그대로 유지
  export interface AxiosInstance {
    get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
    create(config?: CreateAxiosDefaults): CustomAxiosInstance;
  }
}