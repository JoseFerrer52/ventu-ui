import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  AuthError,
  BadRequestError,
  ConnectionError,
  ForbidenError,
  MethodNotAllowed,
  NotFoundError,
  ServerError,
} from "../utilities/errorTypes/errorTypes.utility"; 
const ABORT_REQUEST = 6000; // Tiempo en milisegundos

export interface HttpOptions {
  method: "GET" | "POST" | "PUT" | "DELETE" | "OPTIONS";
  headers?: HeadersInit;
  body?: any;
  signal?: AbortSignal;
  credentials?: "omit" | "include" | "same-origin";
}

interface HttpResponse {
  data: any;
  error:
    | typeof ConnectionError
    | typeof BadRequestError
    | typeof AuthError
    | typeof ForbidenError
    | typeof NotFoundError
    | typeof MethodNotAllowed
    | typeof ServerError
    | null;
  options: any; 
  flags: string[]; 
}

class HttpHandler {
  constructor() {}

  private static showErrorToast(message: string) {
    toast.error(message, {
      position: "top-center",
      autoClose: 30000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  }

  static async customFetch(
    endpoint: string,
    options?: HttpOptions
  ): Promise<HttpResponse> {
    const controller = new AbortController();
    const defaultHeader = {
      accept: "application/json; charset=utf-8",
    };

    options = options || ({} as HttpOptions);
    options.method = options.method || "GET";
    options.headers = options.headers
      ? { ...defaultHeader, ...options.headers }
      : defaultHeader;
    options.credentials = 'include';
    if (options.body) {
      options.body = JSON.stringify(options.body);
    } else {

      delete options.body;
    }
    
    options.signal = controller.signal;

    try {

      const timeoutId = setTimeout(
        () => controller.abort(new ConnectionError("La solicitud tardó demasiado", options)),
        ABORT_REQUEST
      );

      console.log("data", endpoint, options);
      
      const response = await fetch(endpoint, options);
      clearTimeout(timeoutId); 

      console.log("response", response);
      

      if (!response.ok) {
        let resJson: any = {};
        try {
          resJson = await response.json(); 
        } catch (jsonError) {

          console.error("Error al parsear la respuesta de error como JSON:", jsonError);
        }

        let errorInstance: any = null;
        let errorMessage: string = "Error desconocido";

        if (response.status === 400) {
          errorMessage = resJson.message ?? "Solicitud incorrecta";
          errorInstance = new BadRequestError(errorMessage, resJson);
        } else if (response.status === 401) {
          errorMessage = "No autorizado";
          errorInstance = new AuthError(errorMessage, response);
        } else if (response.status === 403) {
          errorMessage = "No permitido";
          errorInstance = new ForbidenError(errorMessage, response);
        } else if (response.status === 404) {
          errorMessage = "Recurso no encontrado";
          errorInstance = new NotFoundError(errorMessage, response);
        } else if (response.status === 405) {
          errorMessage = "Método no admitido";
          errorInstance = new MethodNotAllowed(errorMessage, response);
        } else if (response.status >= 500) {
          errorMessage = "Error del servidor";
          console.log(response);
          errorInstance = new ServerError(errorMessage, response);
        } else {

          errorMessage = resJson.message || `Error HTTP: ${response.status}`;
          errorInstance = new Error(errorMessage);
        }

        this.showErrorToast(errorMessage);
        return {
          data: null,
          error: errorInstance,
          options: {},
          flags: [],
        };
      }

      const resJson = await response.json();
      return {
        data: resJson,
        error: null,
        options: {},
        flags: [],
      };

    } catch (error: any) {

      let newError: any = error;
      let errorMessage: string = "Error desconocido";

      if (error instanceof TypeError) {

        errorMessage = "Fallo de red. Por favor, revisa tu conexión.";
        newError = new ConnectionError(errorMessage, options);
      } else if (error.name === 'AbortError') {
    
        errorMessage = "La solicitud tardó demasiado en responder.";

        if (!(error instanceof ConnectionError)) {
            newError = new ConnectionError(errorMessage, options);
        }
      } else {

        errorMessage = error.message || "Ha ocurrido un error inesperado.";
        newError = new Error(errorMessage);
      }

      this.showErrorToast(errorMessage);
      return {
        data: null,
        error: newError,
        options: {},
        flags: [],
      };
    }
  }

  static get(endpoint: string, options?: HttpOptions) {
    return this.customFetch(endpoint, { ...options, method: "GET" });
  }

  static post(endpoint: string, options: HttpOptions) {
    return this.customFetch(endpoint, { ...options, method: "POST" });
  }

  static put(endpoint: string, options: HttpOptions) {
    return this.customFetch(endpoint, { ...options, method: "PUT" });
  }

  static del(endpoint: string, options: HttpOptions) {
    return this.customFetch(endpoint, { ...options, method: "DELETE" });
  }
}

export default HttpHandler;
