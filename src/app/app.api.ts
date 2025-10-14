import { Axios, AxiosResponse } from 'axios';
import { DeviceResponse, GenericResponse, LoginResponse, LoginWithCodeResponse } from './app.types';

export class GowaApi {
  constructor(private axios: Axios) {}

  public async login(): Promise<AxiosResponse<LoginResponse, any, {}>> {
    return await this.axios.get<LoginResponse>('/app/login');
  }

  public async loginWithPairingCode(
    phone: string,
  ): Promise<AxiosResponse<LoginWithCodeResponse, any, {}>> {
    return await this.axios.get<LoginWithCodeResponse>('/app/login-with-code', {
      params: { phone },
    });
  }

  public async logout(): Promise<AxiosResponse<GenericResponse, any, {}>> {
    return await this.axios.get<GenericResponse>('/app/logout');
  }

  public async reconnect(): Promise<AxiosResponse<GenericResponse, any, {}>> {
    return await this.axios.get<GenericResponse>('/app/reconnect');
  }

  public async getListOfConnectedDevices(): Promise<
    AxiosResponse<DeviceResponse, any, {}> | undefined
  > {
    return await this.axios.get<DeviceResponse>('/app/devices');
  }
}
