import type { AxiosResponse } from "axios";
import type { CredentialsData, RegisterData, SuccessAuthData } from "../../../types.gen";
import { fakeAxiosResponse } from "../helpers";

export async function authUser(data: CredentialsData): Promise<AxiosResponse<SuccessAuthData>> {
    if (data.login == "seller") {
        return fakeAxiosResponse({
            access_token: "aaa",
            profile: {
                firstName: "Shop",
                lastName: "IP Andreev",
                kind: "seller",
                userId: 1,
            }
        });
    }

    return fakeAxiosResponse({
        access_token: "aaa",
        profile: {
            firstName: "Ivan",
            lastName: "Ivanov",
            kind: "buyer",
            userId: 2,
        }
    });
}


export async function regUser(data: RegisterData): Promise<AxiosResponse<SuccessAuthData>> {
    if (data.kind == "seller") {
        return fakeAxiosResponse({
            access_token: "aaa",
            profile: {
                firstName: data.firstName,
                lastName: data.lastName,
                kind: "seller",
                userId: 3,
            }
        });
    }

    return fakeAxiosResponse({
            access_token: "aaa",
            profile: {
                firstName: data.firstName,
                lastName: data.lastName,
                kind: "buyer",
                userId: 4,
            }
        });
}
