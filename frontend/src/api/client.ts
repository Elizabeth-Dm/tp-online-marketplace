import type { CreateAxiosDefaults } from "axios"
import axios from "axios"

let PROTOCOL = "http"
let HOSTNAME = process.env.NODE_ENV == "production" ? "127.0.0.1" : window.location.host


const API_BASE_URL = `${PROTOCOL}://${HOSTNAME}/api`

const baseConfig: CreateAxiosDefaults = {
  baseURL: API_BASE_URL,
  withCredentials: true,
}

export const client = axios.create(baseConfig)
