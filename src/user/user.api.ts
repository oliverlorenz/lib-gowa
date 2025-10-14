import { Axios, AxiosResponse } from 'axios';
import {
  UserInfoResponse,
  UserAvatarResponse,
  UserPrivacyResponse,
  UserGroupResponse,
  NewsletterResponse,
  MyListContactsResponse,
  UserCheckResponse,
  BusinessProfileResponse,
} from './user.types';

export class GowaUserApi {
  constructor(private axios: Axios) {}

  public async getUserInfo(phone: string): Promise<AxiosResponse<UserInfoResponse>> {
    return await this.axios.get<UserInfoResponse>('/user/info', { params: { phone } });
  }

  public async getUserAvatar(
    phone: string,
    is_preview?: boolean,
    is_community?: boolean,
  ): Promise<AxiosResponse<UserAvatarResponse>> {
    return await this.axios.get<UserAvatarResponse>('/user/avatar', {
      params: { phone, is_preview, is_community },
    });
  }

  public async changeUserAvatar(
    avatar: File,
  ): Promise<AxiosResponse<{ code: string; message: string; results: string | null }>> {
    const formData = new FormData();
    formData.append('avatar', avatar);
    return await this.axios.post('/user/avatar', formData);
  }

  public async changeUserPushName(
    push_name: string,
  ): Promise<AxiosResponse<{ code: string; message: string; results: string | null }>> {
    return await this.axios.post('/user/pushname', { push_name });
  }

  public async getUserPrivacy(): Promise<AxiosResponse<UserPrivacyResponse>> {
    return await this.axios.get<UserPrivacyResponse>('/user/my/privacy');
  }

  public async getUserGroups(): Promise<AxiosResponse<UserGroupResponse>> {
    return await this.axios.get<UserGroupResponse>('/user/my/groups');
  }

  public async getUserNewsletters(): Promise<AxiosResponse<NewsletterResponse>> {
    return await this.axios.get<NewsletterResponse>('/user/my/newsletters');
  }

  public async getUserContacts(): Promise<AxiosResponse<MyListContactsResponse>> {
    return await this.axios.get<MyListContactsResponse>('/user/my/contacts');
  }

  public async checkUser(phone: string): Promise<AxiosResponse<UserCheckResponse>> {
    return await this.axios.get<UserCheckResponse>('/user/check', { params: { phone } });
  }

  public async getBusinessProfile(phone: string): Promise<AxiosResponse<BusinessProfileResponse>> {
    return await this.axios.get<BusinessProfileResponse>('/user/business-profile', {
      params: { phone },
    });
  }
}
