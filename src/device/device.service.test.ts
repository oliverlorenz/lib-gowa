import { beforeEach, describe, expect, it, type Mocked } from 'vitest';
import { DeviceService } from './device.service.js';
import { mock } from 'vitest-mock-extended';
import { AxiosInstance } from 'axios';
import {
  DeviceListResponse,
  DeviceAddResponse,
  DeviceInfoResponse,
  DeviceStatusResponse,
  DeviceGenericResponse,
} from './device.types.js';

const mockDeviceInfo = {
  id: 'dev1',
  phone_number: '628123456789',
  display_name: 'Test Device',
  state: 'logged_in' as const,
  jid: '628123456789@s.whatsapp.net',
  created_at: '2024-01-01T00:00:00Z',
};

const mockDeviceInfoDto = {
  id: 'dev1',
  phoneNumber: '628123456789',
  displayName: 'Test Device',
  state: 'logged_in' as const,
  jid: '628123456789@s.whatsapp.net',
  createdAt: '2024-01-01T00:00:00Z',
};

const mockDeviceListResponse: DeviceListResponse = {
  code: 'SUCCESS',
  message: 'ok',
  status: 200,
  results: [mockDeviceInfo],
};

const mockDeviceAddResponse: DeviceAddResponse = {
  code: 'SUCCESS',
  message: 'ok',
  status: 200,
  results: mockDeviceInfo,
};

const mockDeviceInfoResponse: DeviceInfoResponse = {
  code: 'SUCCESS',
  message: 'ok',
  status: 200,
  results: mockDeviceInfo,
};

const mockDeviceStatusResponse: DeviceStatusResponse = {
  code: 'SUCCESS',
  message: 'ok',
  status: 200,
  results: { device_id: 'dev1', is_connected: true, is_logged_in: true },
};

const mockDeviceGenericResponse: DeviceGenericResponse = {
  code: 'SUCCESS',
  message: 'ok',
  results: null,
};

describe('DeviceService', () => {
  let axiosMock: Mocked<AxiosInstance>;
  let service: DeviceService;

  beforeEach(() => {
    axiosMock = mock<AxiosInstance>();
    service = new DeviceService(axiosMock);
  });

  // listDevices
  it('listDevices returns DeviceListResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceListResponse } as any);
    const result = await service.listDevices();
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: [mockDeviceInfoDto],
    });
  });
  it('listDevicesOrFail returns DeviceListResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceListResponse } as any);
    const result = await service.listDevicesOrFail();
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: [mockDeviceInfoDto],
    });
  });
  it('listDevicesOrFail throws error if undefined', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.listDevicesOrFail()).rejects.toThrow('List devices failed');
  });

  // addDevice
  it('addDevice returns DeviceAddResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceAddResponse } as any);
    const result = await service.addDevice('dev1');
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: mockDeviceInfoDto,
    });
  });
  it('addDeviceOrFail returns DeviceAddResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceAddResponse } as any);
    const result = await service.addDeviceOrFail('dev1');
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: mockDeviceInfoDto,
    });
  });
  it('addDeviceOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.addDeviceOrFail('dev1')).rejects.toThrow('Add device failed');
  });

  // getDevice
  it('getDevice returns DeviceInfoResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceInfoResponse } as any);
    const result = await service.getDevice('dev1');
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: mockDeviceInfoDto,
    });
  });
  it('getDeviceOrFail returns DeviceInfoResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceInfoResponse } as any);
    const result = await service.getDeviceOrFail('dev1');
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: mockDeviceInfoDto,
    });
  });
  it('getDeviceOrFail throws error if undefined', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.getDeviceOrFail('dev1')).rejects.toThrow("Device not found: 'dev1'");
  });

  // removeDevice
  it('removeDevice returns DeviceGenericResponse', async () => {
    axiosMock.delete.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.removeDevice('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('removeDeviceOrFail returns DeviceGenericResponse', async () => {
    axiosMock.delete.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.removeDeviceOrFail('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('removeDeviceOrFail throws error if undefined', async () => {
    axiosMock.delete.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.removeDeviceOrFail('dev1')).rejects.toThrow(
      "Remove device failed: 'dev1'",
    );
  });

  // loginDevice
  it('loginDevice returns DeviceGenericResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.loginDevice('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('loginDeviceOrFail returns DeviceGenericResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.loginDeviceOrFail('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('loginDeviceOrFail throws error if undefined', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.loginDeviceOrFail('dev1')).rejects.toThrow("Login device failed: 'dev1'");
  });

  // loginDeviceWithCode
  it('loginDeviceWithCode returns DeviceGenericResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.loginDeviceWithCode('dev1', '628123456789');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('loginDeviceWithCodeOrFail returns DeviceGenericResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.loginDeviceWithCodeOrFail('dev1', '628123456789');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('loginDeviceWithCodeOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.loginDeviceWithCodeOrFail('dev1', '628123456789')).rejects.toThrow(
      "Login device with code failed: 'dev1'",
    );
  });

  // logoutDevice
  it('logoutDevice returns DeviceGenericResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.logoutDevice('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('logoutDeviceOrFail returns DeviceGenericResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.logoutDeviceOrFail('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('logoutDeviceOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.logoutDeviceOrFail('dev1')).rejects.toThrow(
      "Logout device failed: 'dev1'",
    );
  });

  // reconnectDevice
  it('reconnectDevice returns DeviceGenericResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.reconnectDevice('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('reconnectDeviceOrFail returns DeviceGenericResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockDeviceGenericResponse } as any);
    const result = await service.reconnectDeviceOrFail('dev1');
    expect(result).toEqual(mockDeviceGenericResponse);
  });
  it('reconnectDeviceOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.reconnectDeviceOrFail('dev1')).rejects.toThrow(
      "Reconnect device failed: 'dev1'",
    );
  });

  // getDeviceStatus
  it('getDeviceStatus returns DeviceStatusResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceStatusResponse } as any);
    const result = await service.getDeviceStatus('dev1');
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: { deviceId: 'dev1', isConnected: true, isLoggedIn: true },
    });
  });
  it('getDeviceStatusOrFail returns DeviceStatusResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockDeviceStatusResponse } as any);
    const result = await service.getDeviceStatusOrFail('dev1');
    expect(result).toEqual({
      code: 'SUCCESS',
      message: 'ok',
      status: 200,
      results: { deviceId: 'dev1', isConnected: true, isLoggedIn: true },
    });
  });
  it('getDeviceStatusOrFail throws error if undefined', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: undefined } as any);
    await expect(service.getDeviceStatusOrFail('dev1')).rejects.toThrow(
      "Get device status failed: 'dev1'",
    );
  });

  describe('create', () => {
    it('creates a DeviceService instance with provided AxiosInstance', () => {
      const axiosInstance = mock<AxiosInstance>();
      const serviceInstance = DeviceService.create(axiosInstance);
      expect(serviceInstance).toBeInstanceOf(DeviceService);
    });
  });
});
