import type { AxiosResponse } from "axios";
import type { CredentialsData, RegisterData, SuccessAuthData } from "../../../types.gen";
import { client } from "../client";

export async function authUser(data: CredentialsData): Promise<AxiosResponse<SuccessAuthData>> {
    return client.post("/account/auth", data)
}

export async function regUser(data: RegisterData): Promise<AxiosResponse<SuccessAuthData>> {
    return client.post("/account/reg", data)
}
