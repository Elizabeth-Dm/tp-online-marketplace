import type { AxiosResponse, InternalAxiosRequestConfig } from "axios"

export async function fakeAxiosResponse<T>(
  mockData: T,
  delayMs = 300,
): Promise<AxiosResponse<T>> {
  await new Promise((resolve) => setTimeout(resolve, delayMs))

  return {
    data: mockData,
    status: 200,
    statusText: "OK",
    headers: {},
    config: { headers: {} } as InternalAxiosRequestConfig,
  }
}
