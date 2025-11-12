type ApiErrorParams = {
  source: string;
  method: string;
  message: string;
  statusCode: number;
};

type ApiResponse<T> = {
  message: string;
  data: T;
};

type ApiErrorResponse = {
  message: string;
};

export class ApiError extends Error {
  source: string;
  method: string;
  statusCode: number;

  constructor({ source, method, message, statusCode }: ApiErrorParams) {
    super(message);
    this.source = source;
    this.method = method;
    this.statusCode = statusCode;
  }

  toString(): string {
    return `[API Error] ${JSON.stringify({
      method: this.method,
      source: this.source,
      statusCode: this.statusCode,
      message: this.message,
    })}`;
  }
}

export interface ApiRequestParams {
  path: string;
  method: "GET" | "POST" | "DELETE" | "PATCH" | "PUT";
  sourceFunctionName?: string;
  token?: string;
  body?: Record<string, unknown> | Record<string, unknown>[];
}

// api wrapper
export async function apiRequest<T>({
  path,
  method,
  token,
  body,
  sourceFunctionName,
}: {
  path: string;
  method: "GET";
  token?: string;
  body?: Record<string, unknown>;
  sourceFunctionName?: string;
}): Promise<T> {

  const baseUrl = 'http://localhost:3000'
  const response = await fetch(`${baseUrl}/${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  const result = await response.json();
  return result.data ?? result;
}
