export async function fakeAxiosResponse(data: null): Promise<void>;
export async function fakeAxiosResponse<T>(data: T): Promise<T>;

export async function fakeAxiosResponse<T>(
  data: T | null,
): Promise<T | void> {
  if (data === null) {
    return;
  }

  return data;
}