import type { AxiosResponse } from "axios";
import type { AnswerQuestionRequest, AskQuestionRequest, CreateProductRequest, EditProductRequest, ProductData, ProductParams } from "../../../types.gen";
import { catalogProducts } from "../../data/catalog";
import { fakeAxiosResponse } from "../helpers";
import { sellerListings } from "../../data/seller";
// import { client } from "../client";

export async function getProductById(id: number): Promise<AxiosResponse<ProductData | undefined>> {
    return fakeAxiosResponse(catalogProducts[id - 1]);
}

export async function getProducts(_params: ProductParams): Promise<AxiosResponse<ProductData[]>> {
    // return client.get("/catalog/products", {data: params})
    return fakeAxiosResponse(catalogProducts);
}

export async function getSellerProducts(): Promise<AxiosResponse<ProductData[]>> {
    // return client.get("/catalog/products", {data: params})
    return fakeAxiosResponse(sellerListings);
}

export async function askQuestionForProduct(_id: number, _data: AskQuestionRequest): Promise<AxiosResponse<null>> {
    return fakeAxiosResponse(null);
}

export async function answerToQuestionForProduct({product_id: _p, question_id: _q, data: _d}: {product_id: number, question_id:number, data: AnswerQuestionRequest}): Promise<AxiosResponse<null>> {
    return fakeAxiosResponse(null);
}

export async function createProduct(_data: CreateProductRequest): Promise<AxiosResponse<ProductData>> {
    return fakeAxiosResponse(catalogProducts[0]);
}

export async function editProduct(_id: number, _data: EditProductRequest): Promise<AxiosResponse<null>> {
    // return client.put("/catalog/edit-product", data)
    return fakeAxiosResponse(null);
}
