import { type AxiosInstance } from 'axios';
import {
  type DeviceAddResponse,
  type DeviceAddResponseDto,
  type DeviceGenericResponse,
  type DeviceInfoResponse,
  type DeviceInfoResponseDto,
  type DeviceListResponse,
  type DeviceListResponseDto,
  type DeviceStatusResponse,
  type DeviceStatusResponseDto,
} from './device.types.js';

export class DeviceService {
  public static create(axios: AxiosInstance): DeviceService {
    return new DeviceService(axios);
  }

  constructor(private readonly axios: AxiosInstance) {}

  public async listDevices(): Promise<DeviceListResponseDto | undefined> {
    const response = await this.axios.get<DeviceListResponse | undefined>('/devices');
    if (response.data === undefined) return undefined;
    return {
      code: response.data.code,
      message: response.data.message,
      status: response.data.status,
      results: response.data.results.map((d) => ({
        id: d.id,
        phoneNumber: d.phone_number,
        displayName: d.display_name,
        state: d.state,
        jid: d.jid,
        createdAt: d.created_at,
      })),
    };
  }

  public async listDevicesOrFail(): Promise<DeviceListResponseDto> {
    const result = await this.listDevices();
    if (!result) throw new Error('List devices failed');
    return result;
  }

  public async addDevice(deviceId?: string): Promise<DeviceAddResponseDto | undefined> {
    const response = await this.axios.post<DeviceAddResponse | undefined>('/devices', {
      device_id: deviceId,
    });
    if (response.data === undefined) return undefined;
    return {
      code: response.data.code,
      message: response.data.message,
      status: response.data.status,
      results: {
        id: response.data.results.id,
        phoneNumber: response.data.results.phone_number,
        displayName: response.data.results.display_name,
        state: response.data.results.state,
        jid: response.data.results.jid,
        createdAt: response.data.results.created_at,
      },
    };
  }

  public async addDeviceOrFail(deviceId?: string): Promise<DeviceAddResponseDto> {
    const result = await this.addDevice(deviceId);
    if (!result) throw new Error('Add device failed');
    return result;
  }

  public async getDevice(deviceId: string): Promise<DeviceInfoResponseDto | undefined> {
    const response = await this.axios.get<DeviceInfoResponse | undefined>(`/devices/${deviceId}`);
    if (response.data === undefined) return undefined;
    return {
      code: response.data.code,
      message: response.data.message,
      status: response.data.status,
      results: {
        id: response.data.results.id,
        phoneNumber: response.data.results.phone_number,
        displayName: response.data.results.display_name,
        state: response.data.results.state,
        jid: response.data.results.jid,
        createdAt: response.data.results.created_at,
      },
    };
  }

  public async getDeviceOrFail(deviceId: string): Promise<DeviceInfoResponseDto> {
    const result = await this.getDevice(deviceId);
    if (!result) throw new Error(`Device not found: '${deviceId}'`);
    return result;
  }

  public async removeDevice(deviceId: string): Promise<DeviceGenericResponse | undefined> {
    const response = await this.axios.delete<DeviceGenericResponse>(`/devices/${deviceId}`);
    return response.data;
  }

  public async removeDeviceOrFail(deviceId: string): Promise<DeviceGenericResponse> {
    const result = await this.removeDevice(deviceId);
    if (!result) throw new Error(`Remove device failed: '${deviceId}'`);
    return result;
  }

  public async loginDevice(deviceId: string): Promise<DeviceGenericResponse | undefined> {
    const response = await this.axios.get<DeviceGenericResponse>(`/devices/${deviceId}/login`);
    return response.data;
  }

  public async loginDeviceOrFail(deviceId: string): Promise<DeviceGenericResponse> {
    const result = await this.loginDevice(deviceId);
    if (!result) throw new Error(`Login device failed: '${deviceId}'`);
    return result;
  }

  public async loginDeviceWithCode(
    deviceId: string,
    phone: string,
  ): Promise<DeviceGenericResponse | undefined> {
    const response = await this.axios.post<DeviceGenericResponse>(
      `/devices/${deviceId}/login/code`,
      null,
      { params: { phone } },
    );
    return response.data;
  }

  public async loginDeviceWithCodeOrFail(
    deviceId: string,
    phone: string,
  ): Promise<DeviceGenericResponse> {
    const result = await this.loginDeviceWithCode(deviceId, phone);
    if (!result) throw new Error(`Login device with code failed: '${deviceId}'`);
    return result;
  }

  public async logoutDevice(deviceId: string): Promise<DeviceGenericResponse | undefined> {
    const response = await this.axios.post<DeviceGenericResponse>(
      `/devices/${deviceId}/logout`,
      null,
    );
    return response.data;
  }

  public async logoutDeviceOrFail(deviceId: string): Promise<DeviceGenericResponse> {
    const result = await this.logoutDevice(deviceId);
    if (!result) throw new Error(`Logout device failed: '${deviceId}'`);
    return result;
  }

  public async reconnectDevice(deviceId: string): Promise<DeviceGenericResponse | undefined> {
    const response = await this.axios.post<DeviceGenericResponse>(
      `/devices/${deviceId}/reconnect`,
      null,
    );
    return response.data;
  }

  public async reconnectDeviceOrFail(deviceId: string): Promise<DeviceGenericResponse> {
    const result = await this.reconnectDevice(deviceId);
    if (!result) throw new Error(`Reconnect device failed: '${deviceId}'`);
    return result;
  }

  public async getDeviceStatus(deviceId: string): Promise<DeviceStatusResponseDto | undefined> {
    const response = await this.axios.get<DeviceStatusResponse | undefined>(
      `/devices/${deviceId}/status`,
    );
    if (response.data === undefined) return undefined;
    return {
      code: response.data.code,
      message: response.data.message,
      status: response.data.status,
      results: {
        deviceId: response.data.results.device_id,
        isConnected: response.data.results.is_connected,
        isLoggedIn: response.data.results.is_logged_in,
      },
    };
  }

  public async getDeviceStatusOrFail(deviceId: string): Promise<DeviceStatusResponseDto> {
    const result = await this.getDeviceStatus(deviceId);
    if (!result) throw new Error(`Get device status failed: '${deviceId}'`);
    return result;
  }
}
