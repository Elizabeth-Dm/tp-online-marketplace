import axios, { type AxiosResponse } from "axios";
import type {
    AnswerQuestionRequest,
    AskQuestionRequest,
    CreateProductRequest,
    EditProductRequest,
    ProductData,
    ProductParams,
} from "../../../types.gen";
import { client } from "../client";

export async function getProductById(id: number): Promise<AxiosResponse<ProductData | undefined>> {
    try {
        return await client.get(`/catalog/products/${id}`);
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            return {
                ...error.response,
                data: undefined,
            };
        }
        throw error;
    }
}

export async function getProducts(params: ProductParams): Promise<AxiosResponse<ProductData[]>> {
    const query = {
        ...params,
        salesType: Array.isArray(params.salesType)
            ? params.salesType.join(",")
            : params.salesType,
    };

    return client.get("/catalog/products", { params: query });
}

export async function getSellerProducts(): Promise<AxiosResponse<ProductData[]>> {
    return client.get("/catalog/my-products");
}

export async function askQuestionForProduct(
    id: number,
    data: AskQuestionRequest,
): Promise<AxiosResponse<null>> {
    return await client.post(`/catalog/products/${id}/questions`, data)
}

export async function answerToQuestionForProduct({
    product_id,
    question_id,
    data,
}: {
    product_id: number;
    question_id: number;
    data: AnswerQuestionRequest;
}): Promise<AxiosResponse<null>> {
    return await client.post(`/catalog/products/${product_id}/questions/${question_id}/answer`, data)
}

export async function createProduct(data: CreateProductRequest, images: Blob[]): Promise<AxiosResponse<ProductData>> {
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));

    images.forEach((image, index) => {
        formData.append("images", image, `image-${index}`);
    });

    return client.post("/catalog/create-product", formData, {
        headers: { "Content-Type": "multipart/form-data"}
    });
}

export async function editProduct(
    id: number,
    data: EditProductRequest,
): Promise<AxiosResponse<null>> {
    return await client.put("/catalog/edit-product", data, { params: { id } })
}
