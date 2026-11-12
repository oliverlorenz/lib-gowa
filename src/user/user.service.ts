import { type AxiosInstance } from 'axios';
import {
  type UserInfoResponse,
  type UserAvatarResponse,
  type UserPrivacyResponse,
  type UserGroupResponse,
  type NewsletterResponse,
  type MyListContactsResponse,
  type UserCheckResponse,
  type BusinessProfileResponse,
} from './user.types.js';

export class UserService {
  public static create(axios: AxiosInstance): UserService {
    return new UserService(axios);
  }

  constructor(private readonly axios: AxiosInstance) {}

  public async getUserInfo(phone: string): Promise<UserInfoResponse | undefined> {
    const response = await this.axios.get<UserInfoResponse>('/user/info', { params: { phone } });
    return response.data;
  }

  public async getUserInfoOrFail(phone: string): Promise<UserInfoResponse> {
    const result = await this.getUserInfo(phone);
    if (!result) throw new Error(`User info not found for phone '${phone}'`);
    return result;
  }

  public async getUserAvatar(
    phone: string,
    is_preview?: boolean,
    is_community?: boolean,
  ): Promise<UserAvatarResponse | undefined> {
    const response = await this.axios.get<UserAvatarResponse>('/user/avatar', {
      params: { phone, is_preview, is_community },
    });
    return response.data;
  }

  public async getUserAvatarOrFail(
    phone: string,
    is_preview?: boolean,
    is_community?: boolean,
  ): Promise<UserAvatarResponse> {
    const result = await this.getUserAvatar(phone, is_preview, is_community);
    if (!result) throw new Error(`User avatar not found for phone '${phone}'`);
    return result;
  }

  public async changeUserAvatar(
    avatar: File,
  ): Promise<{ code: string; message: string; results: string | null } | undefined> {
    const formData = new FormData();
    formData.append('avatar', avatar);
    const response = await this.axios.post('/user/avatar', formData);
    return response.data;
  }

  public async changeUserAvatarOrFail(
    avatar: File,
  ): Promise<{ code: string; message: string; results: string | null }> {
    const result = await this.changeUserAvatar(avatar);
    if (!result) throw new Error('Failed to change user avatar');
    return result;
  }

  public async changeUserPushName(
    pushName: string,
  ): Promise<{ code: string; message: string; results: string | null } | undefined> {
    const response = await this.axios.post('/user/pushname', { push_name: pushName });
    return response.data;
  }

  public async changeUserPushNameOrFail(
    pushName: string,
  ): Promise<{ code: string; message: string; results: string | null }> {
    const result = await this.changeUserPushName(pushName);
    if (!result) throw new Error('Failed to change user push name');
    return result;
  }

  public async getUserPrivacy(): Promise<UserPrivacyResponse | undefined> {
    const response = await this.axios.get<UserPrivacyResponse>('/user/my/privacy');
    return response.data;
  }

  public async getUserPrivacyOrFail(): Promise<UserPrivacyResponse> {
    const result = await this.getUserPrivacy();
    if (!result) throw new Error('User privacy not found');
    return result;
  }

  public async getUserGroups(): Promise<UserGroupResponse | undefined> {
    const response = await this.axios.get<UserGroupResponse>('/user/my/groups');
    return response.data;
  }

  public async getUserGroupsOrFail(): Promise<UserGroupResponse> {
    const result = await this.getUserGroups();
    if (!result) throw new Error('User groups not found');
    return result;
  }

  public async getUserNewsletters(): Promise<NewsletterResponse | undefined> {
    const response = await this.axios.get<NewsletterResponse>('/user/my/newsletters');
    return response.data;
  }

  public async getUserNewslettersOrFail(): Promise<NewsletterResponse> {
    const result = await this.getUserNewsletters();
    if (!result) throw new Error('User newsletters not found');
    return result;
  }

  public async getUserContacts(): Promise<MyListContactsResponse | undefined> {
    const response = await this.axios.get<MyListContactsResponse>('/user/my/contacts');
    return response.data;
  }

  public async getUserContactsOrFail(): Promise<MyListContactsResponse> {
    const result = await this.getUserContacts();
    if (!result) throw new Error('User contacts not found');
    return result;
  }

  public async checkUser(phone: string): Promise<UserCheckResponse | undefined> {
    const response = await this.axios.get<UserCheckResponse>('/user/check', { params: { phone } });
    return response.data;
  }

  public async checkUserOrFail(phone: string): Promise<UserCheckResponse> {
    const result = await this.checkUser(phone);
    if (!result) throw new Error(`User check failed for phone '${phone}'`);
    return result;
  }

  public async getBusinessProfile(phone: string): Promise<BusinessProfileResponse | undefined> {
    const response = await this.axios.get<BusinessProfileResponse>('/user/business-profile', {
      params: { phone },
    });
    return response.data;
  }

  public async getBusinessProfileOrFail(phone: string): Promise<BusinessProfileResponse> {
    const result = await this.getBusinessProfile(phone);
    if (!result) throw new Error(`Business profile not found for phone '${phone}'`);
    return result;
  }
}
