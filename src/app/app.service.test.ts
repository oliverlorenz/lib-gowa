import { beforeEach, describe, expect, it, type Mocked } from 'vitest';
import { AppService } from './app.service.js';
import {
  AppStatusResponse,
  DeviceResponse,
  GenericResponse,
  LoginResponse,
  LoginWithCodeResponse,
} from './app.types.js';
import { AxiosHeaders, AxiosInstance, AxiosResponse } from 'axios';
import { mock } from 'vitest-mock-extended';

describe('GowaAppService', () => {
  let axiosMock: Mocked<AxiosInstance>;
  let service: AppService;

  beforeEach(() => {
    axiosMock = mock<AxiosInstance>();
    service = new AppService(axiosMock);
  });

  describe('login', () => {
    it('returns LoginResponse data', async () => {
      const mockResponse: AxiosResponse<LoginResponse> = {
        data: { code: '200', message: 'ok', results: { qr_duration: 10, qr_link: 'link' } },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.login();
      expect(result).toEqual(mockResponse.data);
    });

    it('loginOrFail returns LoginResponse data', async () => {
      const mockResponse: AxiosResponse<LoginResponse> = {
        data: { code: '200', message: 'ok', results: { qr_duration: 10, qr_link: 'link' } },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.loginOrFail();
      expect(result).toEqual(mockResponse.data);
    });

    it('loginOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as AxiosResponse<LoginResponse>);
      await expect(service.loginOrFail()).rejects.toThrow('Login failed: No response');
    });
  });

  describe('loginWithPairingCode', () => {
    it('returns LoginWithCodeResponse data', async () => {
      const mockResponse: AxiosResponse<LoginWithCodeResponse> = {
        data: { code: '200', message: 'ok', results: { pair_code: '123456' } },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.loginWithPairingCode('1234567890');
      expect(result).toEqual(mockResponse.data);
    });

    it('loginWithPairingCodeOrFail returns LoginWithCodeResponse data', async () => {
      const mockResponse: AxiosResponse<LoginWithCodeResponse> = {
        data: { code: '200', message: 'ok', results: { pair_code: '123456' } },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.loginWithPairingCodeOrFail('1234567890');
      expect(result).toEqual(mockResponse.data);
    });

    it('loginWithPairingCodeOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as AxiosResponse<LoginWithCodeResponse>);
      await expect(service.loginWithPairingCodeOrFail('1234567890')).rejects.toThrow(
        "Login with pairing code failed for phone '1234567890'",
      );
    });
  });

  describe('logout', () => {
    it('returns GenericResponse data', async () => {
      const mockResponse: AxiosResponse<GenericResponse> = {
        data: { code: '200', message: 'ok', results: 'logout' },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.logout();
      expect(result).toEqual(mockResponse.data);
    });

    it('logoutOrFail returns GenericResponse data', async () => {
      const mockResponse: AxiosResponse<GenericResponse> = {
        data: { code: '200', message: 'ok', results: 'logout' },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.logoutOrFail();
      expect(result).toEqual(mockResponse.data);
    });

    it('logoutOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as AxiosResponse<GenericResponse>);
      await expect(service.logoutOrFail()).rejects.toThrow('Logout failed: No response');
    });
  });

  describe('reconnect', () => {
    it('returns GenericResponse data', async () => {
      const mockResponse: AxiosResponse<GenericResponse> = {
        data: { code: '200', message: 'ok', results: 'reconnect' },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.reconnect();
      expect(result).toEqual(mockResponse.data);
    });

    it('reconnectOrFail returns GenericResponse data', async () => {
      const mockResponse: AxiosResponse<GenericResponse> = {
        data: { code: '200', message: 'ok', results: 'reconnect' },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.reconnectOrFail();
      expect(result).toEqual(mockResponse.data);
    });

    it('reconnectOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as AxiosResponse<GenericResponse>);
      await expect(service.reconnectOrFail()).rejects.toThrow('Reconnect failed: No response');
    });
  });

  describe('getListOfConnectedDevices', () => {
    it('returns DeviceResponse data', async () => {
      const mockResponse: AxiosResponse<DeviceResponse> = {
        data: { code: '200', message: 'ok', results: [{ name: 'Device1', device: 'dev1' }] },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.getListOfConnectedDevices();
      expect(result).toEqual(mockResponse.data);
    });

    it('getListOfConnectedDevicesOrFail returns DeviceResponse data', async () => {
      const mockResponse: AxiosResponse<DeviceResponse> = {
        data: { code: '200', message: 'ok', results: [{ name: 'Device1', device: 'dev1' }] },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.getListOfConnectedDevicesOrFail();
      expect(result).toEqual(mockResponse.data);
    });

    it('getListOfConnectedDevicesOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as AxiosResponse<DeviceResponse>);
      await expect(service.getListOfConnectedDevicesOrFail()).rejects.toThrow(
        'No connected devices found',
      );
    });
  });

  describe('getStatus', () => {
    it('returns AppStatusResponse data', async () => {
      const mockResponse: AxiosResponse<AppStatusResponse> = {
        data: {
          code: 'SUCCESS',
          message: 'ok',
          results: { is_connected: true, is_logged_in: true, device_id: 'dev1' },
        },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.getStatus();
      expect(result).toEqual(mockResponse.data);
    });

    it('getStatusOrFail returns AppStatusResponse data', async () => {
      const mockResponse: AxiosResponse<AppStatusResponse> = {
        data: {
          code: 'SUCCESS',
          message: 'ok',
          results: { is_connected: true, is_logged_in: true, device_id: 'dev1' },
        },
        status: 200,
        statusText: 'OK',
        headers: new AxiosHeaders(),
        config: { headers: new AxiosHeaders() },
      };
      axiosMock.get.mockResolvedValueOnce(mockResponse);
      const result = await service.getStatusOrFail();
      expect(result).toEqual(mockResponse.data);
    });

    it('getStatusOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as AxiosResponse<AppStatusResponse>);
      await expect(service.getStatusOrFail()).rejects.toThrow('Get status failed');
    });
  });

  describe('create', () => {
    it('creates an AppService instance with provided AxiosInstance', () => {
      const axiosInstance = mock<AxiosInstance>();
      const serviceInstance = AppService.create(axiosInstance);
      expect(serviceInstance).toBeInstanceOf(AppService);
    });
  });
});
