import { GowaApi } from './app.api';
import { Axios } from 'axios';
import { mock } from 'jest-mock-extended';
// Removed unused imports

describe('GowaApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let gowaApi: GowaApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    gowaApi = new GowaApi(axiosMock);
  });

  it('should call /app/login and return LoginResponse', async () => {
    const mockResponse = {
      data: { code: '200', message: 'ok', results: { qr_duration: 10, qr_link: 'link' } },
    };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaApi.login();
    expect(axiosMock.get).toHaveBeenCalledWith('/app/login');
    expect(response).toEqual(mockResponse);
  });

  it('should call /app/login-with-code and return LoginWithCodeResponse', async () => {
    const mockResponse = { data: { code: '200', message: 'ok', results: { pair_code: '1234' } } };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaApi.loginWithPairingCode('123456');
    expect(axiosMock.get).toHaveBeenCalledWith('/app/login-with-code', {
      params: { phone: '123456' },
    });
    expect(response).toEqual(mockResponse);
  });

  it('should call /app/logout and return GenericResponse', async () => {
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaApi.logout();
    expect(axiosMock.get).toHaveBeenCalledWith('/app/logout');
    expect(response).toEqual(mockResponse);
  });

  it('should call /app/reconnect and return GenericResponse', async () => {
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaApi.reconnect();
    expect(axiosMock.get).toHaveBeenCalledWith('/app/reconnect');
    expect(response).toEqual(mockResponse);
  });

  it('should call /app/devices and return DeviceResponse', async () => {
    const mockResponse = {
      data: { code: '200', message: 'ok', results: [{ name: 'dev1', device: 'id1' }] },
    };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaApi.getListOfConnectedDevices();
    expect(axiosMock.get).toHaveBeenCalledWith('/app/devices');
    expect(response).toEqual(mockResponse);
  });
});
