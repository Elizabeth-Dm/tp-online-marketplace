import type { CreateAxiosDefaults, InternalAxiosRequestConfig } from "axios"
import axios from "axios"
import { TokenManager } from "./token-manager"

let PROTOCOL = "http"
let HOSTNAME = process.env.NODE_ENV == "production" ? window.location.hostname : window.location.host


export const API_BASE_URL = `${PROTOCOL}://${HOSTNAME}/api`

const baseConfig: CreateAxiosDefaults = {
  baseURL: API_BASE_URL,
  withCredentials: true,
}

export const client = axios.create(baseConfig)

export const requestInterceptor = async (config: InternalAxiosRequestConfig) => {
  const token = TokenManager.getApiToken()

  config.headers.Authorization = token ? `Bearer ${token}` : undefined
  return config
}


client.interceptors.request.use(requestInterceptor)
