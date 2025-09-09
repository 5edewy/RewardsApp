import axios, { AxiosError } from 'axios';

export const axiosInstance = axios.create({
  baseURL: 'https://staging.helloagain.at/api/v1/clients/5189/',
  headers: { Accept: 'application/json' },
  timeout: 15000,
});

axiosInstance.interceptors.response.use(
  res => res,
  (err: AxiosError) => {
    const status = err.response?.status;
    const message = (err.response?.data as any)?.message || err.message;
    return Promise.reject(
      new Error(`Request failed${status ? ` (${status})` : ''}: ${message}`),
    );
  },
);

export const endpoints = {
  rewards: () => 'bounties/',
};

export const apiGet = async <T>(
  path: string,
  params?: Record<string, any>,
): Promise<T> => {
  const p =
    params?.limit && !params?.page_size
      ? { ...params, page_size: params.limit }
      : params;
  const res = await axiosInstance.get<T>(path, { params: p });
  return res.data as any as T;
}
