import type { AxiosResponse } from "axios";
import type { ProductKind } from "../../../types.gen";
import {
  listingBids,
  sellerListings,
  type Bid,
  type SellerListing,
} from "../../data/seller";
import { fakeAxiosResponse } from "../helpers";

export interface ListingFormData {
  name: string;
  description: string;
  kind: ProductKind;
  type: "auction" | "default";
  price: number;
}

export async function getSellerListings(): Promise<AxiosResponse<SellerListing[]>> {
  return fakeAxiosResponse(sellerListings);
}

export async function getListing(id: number): Promise<AxiosResponse<SellerListing>> {
  return fakeAxiosResponse(
    sellerListings.find((listing) => listing.id === id) ?? sellerListings[0],
  );
}

export async function getListingBids(_id: number): Promise<AxiosResponse<Bid[]>> {
  return fakeAxiosResponse(listingBids);
}

export async function createListing(_data: ListingFormData): Promise<AxiosResponse<null>> {
  return fakeAxiosResponse(null);
}

export async function updateListing(
  _id: number,
  _data: ListingFormData,
): Promise<AxiosResponse<null>> {
  return fakeAxiosResponse(null);
}

export async function confirmDeal(_id: number): Promise<AxiosResponse<null>> {
  return fakeAxiosResponse(null);
}