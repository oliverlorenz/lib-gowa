import { type AxiosInstance } from 'axios';
import {
  type AppStatusResponse,
  type DeviceResponse,
  type GenericResponse,
  type LoginResponse,
  type LoginWithCodeResponse,
} from './app.types.js';

export class AppService {
  public static create(axios: AxiosInstance): AppService {
    return new AppService(axios);
  }

  constructor(private readonly axios: AxiosInstance) {}

  public async login(): Promise<LoginResponse | undefined> {
    const response = await this.axios.get<LoginResponse>('/app/login');
    return response.data;
  }

  public async loginOrFail(): Promise<LoginResponse> {
    const result = await this.login();
    if (!result) throw new Error('Login failed: No response');
    return result;
  }

  public async loginWithPairingCode(phone: string): Promise<LoginWithCodeResponse | undefined> {
    const response = await this.axios.get<LoginWithCodeResponse>('/app/login-with-code', {
      params: { phone },
    });
    return response.data;
  }

  public async loginWithPairingCodeOrFail(phone: string): Promise<LoginWithCodeResponse> {
    const result = await this.loginWithPairingCode(phone);
    if (!result) throw new Error(`Login with pairing code failed for phone '${phone}'`);
    return result;
  }

  public async logout(): Promise<GenericResponse | undefined> {
    const response = await this.axios.get<GenericResponse>('/app/logout');
    return response.data;
  }

  public async logoutOrFail(): Promise<GenericResponse> {
    const result = await this.logout();
    if (!result) throw new Error('Logout failed: No response');
    return result;
  }

  public async reconnect(): Promise<GenericResponse | undefined> {
    const response = await this.axios.get<GenericResponse>('/app/reconnect');
    return response.data;
  }

  public async reconnectOrFail(): Promise<GenericResponse> {
    const result = await this.reconnect();
    if (!result) throw new Error('Reconnect failed: No response');
    return result;
  }

  public async getListOfConnectedDevices(): Promise<DeviceResponse | undefined> {
    const response = await this.axios.get<DeviceResponse>('/app/devices');
    return response.data;
  }

  public async getListOfConnectedDevicesOrFail(): Promise<DeviceResponse> {
    const result = await this.getListOfConnectedDevices();
    if (!result) throw new Error('No connected devices found');
    return result;
  }

  public async getStatus(): Promise<AppStatusResponse | undefined> {
    const response = await this.axios.get<AppStatusResponse>('/app/status');
    return response.data;
  }

  public async getStatusOrFail(): Promise<AppStatusResponse> {
    const result = await this.getStatus();
    if (!result) throw new Error('Get status failed');
    return result;
  }
}
