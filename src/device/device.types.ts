import { type CamelCasedPropertiesDeep } from 'type-fest';

export type DeviceInfo = {
  id: string;
  phone_number: string;
  display_name: string;
  state: 'disconnected' | 'connected' | 'logged_in';
  jid: string;
  created_at: string;
};

export type DeviceListResponse = {
  code: string;
  message: string;
  status: number;
  results: DeviceInfo[];
};

export type DeviceAddResponse = {
  code: string;
  message: string;
  status: number;
  results: DeviceInfo;
};

export type DeviceInfoResponse = {
  code: string;
  message: string;
  status: number;
  results: DeviceInfo;
};

export type DeviceStatusResponse = {
  code: string;
  message: string;
  status: number;
  results: {
    device_id: string;
    is_connected: boolean;
    is_logged_in: boolean;
  };
};

export type DeviceGenericResponse = {
  code: string;
  message: string;
  results: string | null;
};

export type DeviceInfoDto = CamelCasedPropertiesDeep<DeviceInfo>;
export type DeviceListResponseDto = CamelCasedPropertiesDeep<DeviceListResponse>;
export type DeviceAddResponseDto = CamelCasedPropertiesDeep<DeviceAddResponse>;
export type DeviceInfoResponseDto = CamelCasedPropertiesDeep<DeviceInfoResponse>;
export type DeviceStatusResponseDto = CamelCasedPropertiesDeep<DeviceStatusResponse>;
