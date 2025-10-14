import { GowaUserApi } from './user.api';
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

export class GowaUserService {
  constructor(private readonly gowaUserApi: GowaUserApi) {}

  async getUserInfo(phone: string): Promise<UserInfoResponse | undefined> {
    const response = await this.gowaUserApi.getUserInfo(phone);
    return response.data;
  }

  async getUserInfoOrFail(phone: string): Promise<UserInfoResponse> {
    const result = await this.getUserInfo(phone);
    if (!result) throw new Error(`User info not found for phone '${phone}'`);
    return result;
  }

  async getUserAvatar(phone: string, is_preview?: boolean, is_community?: boolean): Promise<UserAvatarResponse | undefined> {
    const response = await this.gowaUserApi.getUserAvatar(phone, is_preview, is_community);
    return response.data;
  }

  async getUserAvatarOrFail(phone: string, is_preview?: boolean, is_community?: boolean): Promise<UserAvatarResponse> {
    const result = await this.getUserAvatar(phone, is_preview, is_community);
    if (!result) throw new Error(`User avatar not found for phone '${phone}'`);
    return result;
  }

  async changeUserAvatar(avatar: File): Promise<{ code: string; message: string; results: string | null } | undefined> {
    const response = await this.gowaUserApi.changeUserAvatar(avatar);
    return response.data;
  }

  async changeUserAvatarOrFail(avatar: File): Promise<{ code: string; message: string; results: string | null }> {
    const result = await this.changeUserAvatar(avatar);
    if (!result) throw new Error('Failed to change user avatar');
    return result;
  }

  async changeUserPushName(pushName: string): Promise<{ code: string; message: string; results: string | null } | undefined> {
    const response = await this.gowaUserApi.changeUserPushName(pushName);
    return response.data;
  }

  async changeUserPushNameOrFail(pushName: string): Promise<{ code: string; message: string; results: string | null }> {
    const result = await this.changeUserPushName(pushName);
    if (!result) throw new Error('Failed to change user push name');
    return result;
  }

  async getUserPrivacy(): Promise<UserPrivacyResponse | undefined> {
    const response = await this.gowaUserApi.getUserPrivacy();
    return response.data;
  }

  async getUserPrivacyOrFail(): Promise<UserPrivacyResponse> {
    const result = await this.getUserPrivacy();
    if (!result) throw new Error('User privacy not found');
    return result;
  }

  async getUserGroups(): Promise<UserGroupResponse | undefined> {
    const response = await this.gowaUserApi.getUserGroups();
    return response.data;
  }

  async getUserGroupsOrFail(): Promise<UserGroupResponse> {
    const result = await this.getUserGroups();
    if (!result) throw new Error('User groups not found');
    return result;
  }

  async getUserNewsletters(): Promise<NewsletterResponse | undefined> {
    const response = await this.gowaUserApi.getUserNewsletters();
    return response.data;
  }

  async getUserNewslettersOrFail(): Promise<NewsletterResponse> {
    const result = await this.getUserNewsletters();
    if (!result) throw new Error('User newsletters not found');
    return result;
  }

  async getUserContacts(): Promise<MyListContactsResponse | undefined> {
    const response = await this.gowaUserApi.getUserContacts();
    return response.data;
  }

  async getUserContactsOrFail(): Promise<MyListContactsResponse> {
    const result = await this.getUserContacts();
    if (!result) throw new Error('User contacts not found');
    return result;
  }

  async checkUser(phone: string): Promise<UserCheckResponse | undefined> {
    const response = await this.gowaUserApi.checkUser(phone);
    return response.data;
  }

  async checkUserOrFail(phone: string): Promise<UserCheckResponse> {
    const result = await this.checkUser(phone);
    if (!result) throw new Error(`User check failed for phone '${phone}'`);
    return result;
  }

  async getBusinessProfile(phone: string): Promise<BusinessProfileResponse | undefined> {
    const response = await this.gowaUserApi.getBusinessProfile(phone);
    return response.data;
  }

  async getBusinessProfileOrFail(phone: string): Promise<BusinessProfileResponse> {
    const result = await this.getBusinessProfile(phone);
    if (!result) throw new Error(`Business profile not found for phone '${phone}'`);
    return result;
  }
}
