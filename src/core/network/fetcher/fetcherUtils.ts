function fetchJSONMiddleware(response: globalThis.Response) {
  return response.json().catch((_error) => ({
    // Response may not support `json` conversion, so suppress the error
  }));
}

export {fetchJSONMiddleware};
