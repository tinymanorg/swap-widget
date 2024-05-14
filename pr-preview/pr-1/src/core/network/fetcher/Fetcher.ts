import {generateErrorMessage} from "../../util/error/errorUtils";
import {isObject} from "../../util/object/objectUtils";
import {stringifySearchParams} from "../../util/url/urlUtils";
import FetcherError from "./FetcherError";
import {fetchJSONMiddleware} from "./fetcherUtils";

export type FetcherMiddleware<Argument = any, ResolveWith = any> = (
  dataFromLastMiddleware: Argument
) => Promise<ResolveWith>;

interface FetcherConfig {
  baseUrl: string;
  initOptions?: RequestInit;
  responseMiddlewares?: FetcherMiddleware[];
  rejectMiddlewares?: FetcherMiddleware<FetcherError>[];
}

class Fetcher {
  config: FetcherConfig;

  constructor(config: FetcherConfig) {
    this.config = {
      responseMiddlewares: [fetchJSONMiddleware],
      rejectMiddlewares: [],
      ...config,
      initOptions: {
        ...(config.initOptions || {})
      }
    };
  }

  run<Response>(
    options: Omit<RequestInit, "method" | "body"> & {
      method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
      params?: Record<string, any>;
      responseMiddlewares?: FetcherMiddleware[];
      rejectMiddlewares?: FetcherMiddleware[];
      body?: Record<string, any>;
    },
    path: string
  ): Promise<Response> {
    const {baseUrl, initOptions} = this.config;
    const {params, responseMiddlewares, rejectMiddlewares, body, ...otherOptions} =
      options;

    const url =
      isObject(params) && Object.keys(params).length
        ? `${baseUrl}${path}?${stringifySearchParams(params)}`
        : `${baseUrl}${path}`;

    const fetchOptions = {
      ...initOptions,
      ...otherOptions
    };

    if (body) {
      fetchOptions.body = JSON.stringify(body);
      fetchOptions.headers = {
        ...fetchOptions.headers,
        "Content-Type": "application/json"
      };
    }

    const promise = fetch(url, fetchOptions);

    return promise
      .catch((error) =>
        Promise.reject(
          new FetcherError({
            errorType: "ConnectionError",
            statusCode: NaN,
            data: error,
            message: "Network error. Try again later."
          })
        )
      )
      .then((response) => {
        if (response.ok) {
          return Promise.resolve(response);
        }

        return Promise.reject(response);
      })
      .then(async (response) => {
        const middlewares = responseMiddlewares || this.config.responseMiddlewares;
        let final = response;

        if (middlewares) {
          for (const middleware of middlewares) {
            final = await middleware(final);
          }
        }

        return final as unknown as Promise<Response>;
      })
      .catch(async (errorResponse) => {
        const middlewares = rejectMiddlewares || this.config.rejectMiddlewares;
        let finalError = new FetcherError({
          statusCode: errorResponse.status,
          errorType: "ApiError",
          data: errorResponse,
          message:
            generateErrorMessage(errorResponse) ||
            `${otherOptions.method} ${url} request failed`
        });

        // If the error is not an API error, it may not have a body that supports json conversion
        if (typeof errorResponse.json === "function") {
          const errorResponseJSON = await errorResponse.json();

          finalError = new FetcherError({
            statusCode: errorResponse.status,
            errorType: errorResponseJSON.type || "ApiError",
            data: errorResponseJSON,
            message:
              generateErrorMessage(errorResponseJSON) ||
              `${otherOptions.method} ${url} request failed`
          });
        }

        if (middlewares) {
          for (const middleware of middlewares) {
            finalError = await middleware(finalError);
          }
        }

        return Promise.reject(finalError);
      });
  }
}

export default Fetcher;
