export interface LoginResponse {
  code: string;
  message: string;
  results: {
    qr_duration: number;
    qr_link: string;
  };
}

export interface LoginWithCodeResponse {
  code: string;
  message: string;
  results: {
    pair_code: string;
  };
}

export interface GenericResponse {
  code: string;
  message: string;
  results: string | null;
}

export interface DeviceResponse {
  code: string;
  message: string;
  results: Array<{
    name: string;
    device: string;
  }>;
}
