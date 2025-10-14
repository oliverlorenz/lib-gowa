import { AxiosInstance } from 'axios';
import { AppApi } from './app.api';
import { DeviceResponse, GenericResponse, LoginResponse, LoginWithCodeResponse } from './app.types';

export class AppService {
  constructor(private readonly gowaApi: AppApi) {}

  public static createInstance(axios: AxiosInstance): AppService {
    return new AppService(new AppApi(axios));
  }

  public async login(): Promise<LoginResponse | undefined> {
    const response = await this.gowaApi.login();
    return response.data;
  }

  public async loginOrFail(): Promise<LoginResponse> {
    const result = await this.login();
    if (!result) throw new Error('Login failed: No response');
    return result;
  }

  public async loginWithPairingCode(phone: string): Promise<LoginWithCodeResponse | undefined> {
    const response = await this.gowaApi.loginWithPairingCode(phone);
    return response.data;
  }

  public async loginWithPairingCodeOrFail(phone: string): Promise<LoginWithCodeResponse> {
    const result = await this.loginWithPairingCode(phone);
    if (!result) throw new Error(`Login with pairing code failed for phone '${phone}'`);
    return result;
  }

  public async logout(): Promise<GenericResponse | undefined> {
    const response = await this.gowaApi.logout();
    return response.data;
  }

  public async logoutOrFail(): Promise<GenericResponse> {
    const result = await this.logout();
    if (!result) throw new Error('Logout failed: No response');
    return result;
  }

  public async reconnect(): Promise<GenericResponse | undefined> {
    const response = await this.gowaApi.reconnect();
    return response.data;
  }

  public async reconnectOrFail(): Promise<GenericResponse> {
    const result = await this.reconnect();
    if (!result) throw new Error('Reconnect failed: No response');
    return result;
  }

  public async getListOfConnectedDevices(): Promise<DeviceResponse | undefined> {
    const response = await this.gowaApi.getListOfConnectedDevices();
    /* istanbul ignore next */
    return response?.data;
  }

  public async getListOfConnectedDevicesOrFail(): Promise<DeviceResponse> {
    const result = await this.getListOfConnectedDevices();
    if (!result) throw new Error('No connected devices found');
    return result;
  }
}
