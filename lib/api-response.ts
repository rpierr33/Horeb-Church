// lib/api-response.ts
import { NextResponse } from 'next/server'

export interface ApiSuccessResponse<T> {
  success: true
  data: T
}

export interface ApiErrorResponse {
  success: false
  error: string
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse

export function successResponse<T>(data: T, status: number = 200): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json({ success: true as const, data }, { status })
}

export function errorResponse(message: string, status: number = 400): NextResponse<ApiErrorResponse> {
  return NextResponse.json({ success: false as const, error: message }, { status })
}
