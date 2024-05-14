class AlgodError extends Error {
  data: any;

  constructor(data: any, message: string, ...args: any[]) {
    super(...args);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AlgodError);
    }

    this.name = "AlgodError";
    this.message = message;
    this.data = data;
  }
}

export default AlgodError;
