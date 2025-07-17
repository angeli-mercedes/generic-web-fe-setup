export const baseUrlOrigin = process.env.NEXT_PUBLIC_API_URL;
export enum API_QUERY_KEY {
  SAMPLE = "sample",
}
export enum API_VERSION {
  V0 = "v0",
  V1 = "v1",
}
export const API_ENDPOINT = {
  SAMPLE: (version: string) => {
    return `/api/${version}/sample`;
  },
};
export enum API_METHODS {
  POST = "POST",
  PUT = "PUT",
  GET = "GET",
  DELETE = "DELETE",
  PATCH = "PATCH",
}
export const API_HEADERS = {
  CONTENT_TYPE_APPLICATION_JSON: { "Content-type": "application/json" },
};
