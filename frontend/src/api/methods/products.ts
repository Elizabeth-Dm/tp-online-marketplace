import type { AxiosResponse } from "axios";
import type { AnswerQuestionRequest, AskQuestionRequest, CreateProductRequest, EditProductRequest, ProductData, ProductParams } from "../../../types.gen";
import { fakeAxiosResponse } from "../helpers";

export async function getProductById(_id: number): Promise<AxiosResponse<ProductData | undefined>> {
    // return fakeAxiosResponse({
    //     ...
    // });

    return fakeAxiosResponse(undefined);
}

export async function getProducts(_params: ProductParams): Promise<AxiosResponse<ProductData[]>> {
    // params.category
    // params.priceFrom

    // return fakeAxiosResponse([{
    //     ...
    // }]);

    return fakeAxiosResponse([]);
}

export async function askQuestionForProduct(_id: number, _data: AskQuestionRequest): Promise<AxiosResponse<null>> {
    return fakeAxiosResponse(null);
}

export async function answerToQuestionForProduct({product_id: _p, question_id: _q, data: _d}: {product_id: number, question_id:number, data: AnswerQuestionRequest}): Promise<AxiosResponse<null>> {
    return fakeAxiosResponse(null);
}

export async function createProduct(_data: CreateProductRequest): Promise<AxiosResponse<ProductData>> {
    // ! TODO: fill data
    return fakeAxiosResponse({} as ProductData);
}

export async function editProduct(_data: EditProductRequest): Promise<AxiosResponse<null>> {
    return fakeAxiosResponse(null);
}
