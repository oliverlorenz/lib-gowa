import { Axios, AxiosResponse } from 'axios';
import {
  UserInfoResponse,
  UserAvatarResponse,
  UserPrivacyResponse,
  UserGroupResponse,
  NewsletterResponse,
  MyListContactsResponse,
  UserCheckResponse,
  BusinessProfileResponse
} from './user.types';

export class GowaUserApi {
  constructor(private axios: Axios) {}

  async getUserInfo(phone: string): Promise<AxiosResponse<UserInfoResponse>> {
    return await this.axios.get<UserInfoResponse>('/user/info', { params: { phone } });
  }

  async getUserAvatar(phone: string, is_preview?: boolean, is_community?: boolean): Promise<AxiosResponse<UserAvatarResponse>> {
    return await this.axios.get<UserAvatarResponse>('/user/avatar', { params: { phone, is_preview, is_community } });
  }

  async changeUserAvatar(avatar: File): Promise<AxiosResponse<{ code: string; message: string; results: string | null }>> {
    const formData = new FormData();
    formData.append('avatar', avatar);
    return await this.axios.post('/user/avatar', formData);
  }

  async changeUserPushName(push_name: string): Promise<AxiosResponse<{ code: string; message: string; results: string | null }>> {
    return await this.axios.post('/user/pushname', { push_name });
  }

  async getUserPrivacy(): Promise<AxiosResponse<UserPrivacyResponse>> {
    return await this.axios.get<UserPrivacyResponse>('/user/my/privacy');
  }

  async getUserGroups(): Promise<AxiosResponse<UserGroupResponse>> {
    return await this.axios.get<UserGroupResponse>('/user/my/groups');
  }

  async getUserNewsletters(): Promise<AxiosResponse<NewsletterResponse>> {
    return await this.axios.get<NewsletterResponse>('/user/my/newsletters');
  }

  async getUserContacts(): Promise<AxiosResponse<MyListContactsResponse>> {
    return await this.axios.get<MyListContactsResponse>('/user/my/contacts');
  }

  async checkUser(phone: string): Promise<AxiosResponse<UserCheckResponse>> {
    return await this.axios.get<UserCheckResponse>('/user/check', { params: { phone } });
  }

  async getBusinessProfile(phone: string): Promise<AxiosResponse<BusinessProfileResponse>> {
    return await this.axios.get<BusinessProfileResponse>('/user/business-profile', { params: { phone } });
  }
}
