import { UserService } from './user.service';
import { GowaUserApi } from './user.api';
import { mock } from 'jest-mock-extended';
import {
  mockUserInfoResponse,
  mockUserAvatarResponse,
  mockUserPrivacyResponse,
  mockUserGroupResponse,
  mockNewsletterResponse,
  mockMyListContactsResponse,
  mockUserCheckResponse,
  mockBusinessProfileResponse,
} from './user.mocks';
import { AxiosInstance } from 'axios';

describe('GowaUserService', () => {
  let apiMock: jest.Mocked<GowaUserApi>;
  let service: UserService;

  beforeEach(() => {
    apiMock = mock<GowaUserApi>();
    service = new UserService(apiMock);
  });

  // getUserInfo
  it('getUserInfo returns UserInfoResponse', async () => {
    apiMock.getUserInfo.mockResolvedValueOnce({ data: mockUserInfoResponse } as any);
    const result = await service.getUserInfo('1234567890');
    expect(result).toEqual(mockUserInfoResponse);
  });
  it('getUserInfoOrFail returns UserInfoResponse', async () => {
    apiMock.getUserInfo.mockResolvedValueOnce({ data: mockUserInfoResponse } as any);
    const result = await service.getUserInfoOrFail('1234567890');
    expect(result).toEqual(mockUserInfoResponse);
  });
  it('getUserInfoOrFail throws error if undefined', async () => {
    apiMock.getUserInfo.mockResolvedValueOnce({} as any);
    await expect(service.getUserInfoOrFail('1234567890')).rejects.toThrow(
      "User info not found for phone '1234567890'",
    );
  });

  // getUserAvatar
  it('getUserAvatar returns UserAvatarResponse', async () => {
    apiMock.getUserAvatar.mockResolvedValueOnce({ data: mockUserAvatarResponse } as any);
    const result = await service.getUserAvatar('1234567890', true, false);
    expect(result).toEqual(mockUserAvatarResponse);
  });
  it('getUserAvatarOrFail returns UserAvatarResponse', async () => {
    apiMock.getUserAvatar.mockResolvedValueOnce({ data: mockUserAvatarResponse } as any);
    const result = await service.getUserAvatarOrFail('1234567890', true, false);
    expect(result).toEqual(mockUserAvatarResponse);
  });
  it('getUserAvatarOrFail throws error if undefined', async () => {
    apiMock.getUserAvatar.mockResolvedValueOnce({} as any);
    await expect(service.getUserAvatarOrFail('1234567890', true, false)).rejects.toThrow(
      "User avatar not found for phone '1234567890'",
    );
  });

  // changeUserAvatar
  it('changeUserAvatar returns avatar change response', async () => {
    const avatarFile = new File(['avatar'], 'avatar.jpg');
    apiMock.changeUserAvatar.mockResolvedValueOnce({
      data: { code: '200', message: 'ok', results: 'success' },
    } as any);
    const result = await service.changeUserAvatar(avatarFile);
    expect(result).toEqual({ code: '200', message: 'ok', results: 'success' });
  });
  it('changeUserAvatarOrFail returns avatar change response', async () => {
    const avatarFile = new File(['avatar'], 'avatar.jpg');
    apiMock.changeUserAvatar.mockResolvedValueOnce({
      data: { code: '200', message: 'ok', results: 'success' },
    } as any);
    const result = await service.changeUserAvatarOrFail(avatarFile);
    expect(result).toEqual({ code: '200', message: 'ok', results: 'success' });
  });
  it('changeUserAvatarOrFail throws error if undefined', async () => {
    const avatarFile = new File(['avatar'], 'avatar.jpg');
    apiMock.changeUserAvatar.mockResolvedValueOnce({} as any);
    await expect(service.changeUserAvatarOrFail(avatarFile)).rejects.toThrow(
      'Failed to change user avatar',
    );
  });

  // changeUserPushName
  it('changeUserPushName returns pushname change response', async () => {
    apiMock.changeUserPushName.mockResolvedValueOnce({
      data: { code: '200', message: 'ok', results: 'success' },
    } as any);
    const result = await service.changeUserPushName('NewName');
    expect(result).toEqual({ code: '200', message: 'ok', results: 'success' });
  });
  it('changeUserPushNameOrFail returns pushname change response', async () => {
    apiMock.changeUserPushName.mockResolvedValueOnce({
      data: { code: '200', message: 'ok', results: 'success' },
    } as any);
    const result = await service.changeUserPushNameOrFail('NewName');
    expect(result).toEqual({ code: '200', message: 'ok', results: 'success' });
  });
  it('changeUserPushNameOrFail throws error if undefined', async () => {
    apiMock.changeUserPushName.mockResolvedValueOnce({} as any);
    await expect(service.changeUserPushNameOrFail('NewName')).rejects.toThrow(
      'Failed to change user push name',
    );
  });

  // getUserPrivacy
  it('getUserPrivacy returns UserPrivacyResponse', async () => {
    apiMock.getUserPrivacy.mockResolvedValueOnce({ data: mockUserPrivacyResponse } as any);
    const result = await service.getUserPrivacy();
    expect(result).toEqual(mockUserPrivacyResponse);
  });
  it('getUserPrivacyOrFail returns UserPrivacyResponse', async () => {
    apiMock.getUserPrivacy.mockResolvedValueOnce({ data: mockUserPrivacyResponse } as any);
    const result = await service.getUserPrivacyOrFail();
    expect(result).toEqual(mockUserPrivacyResponse);
  });
  it('getUserPrivacyOrFail throws error if undefined', async () => {
    apiMock.getUserPrivacy.mockResolvedValueOnce({} as any);
    await expect(service.getUserPrivacyOrFail()).rejects.toThrow('User privacy not found');
  });

  // getUserGroups
  it('getUserGroups returns UserGroupResponse', async () => {
    apiMock.getUserGroups.mockResolvedValueOnce({ data: mockUserGroupResponse } as any);
    const result = await service.getUserGroups();
    expect(result).toEqual(mockUserGroupResponse);
  });
  it('getUserGroupsOrFail returns UserGroupResponse', async () => {
    apiMock.getUserGroups.mockResolvedValueOnce({ data: mockUserGroupResponse } as any);
    const result = await service.getUserGroupsOrFail();
    expect(result).toEqual(mockUserGroupResponse);
  });
  it('getUserGroupsOrFail throws error if undefined', async () => {
    apiMock.getUserGroups.mockResolvedValueOnce({} as any);
    await expect(service.getUserGroupsOrFail()).rejects.toThrow('User groups not found');
  });

  // getUserNewsletters
  it('getUserNewsletters returns NewsletterResponse', async () => {
    apiMock.getUserNewsletters.mockResolvedValueOnce({ data: mockNewsletterResponse } as any);
    const result = await service.getUserNewsletters();
    expect(result).toEqual(mockNewsletterResponse);
  });
  it('getUserNewslettersOrFail returns NewsletterResponse', async () => {
    apiMock.getUserNewsletters.mockResolvedValueOnce({ data: mockNewsletterResponse } as any);
    const result = await service.getUserNewslettersOrFail();
    expect(result).toEqual(mockNewsletterResponse);
  });
  it('getUserNewslettersOrFail throws error if undefined', async () => {
    apiMock.getUserNewsletters.mockResolvedValueOnce({} as any);
    await expect(service.getUserNewslettersOrFail()).rejects.toThrow('User newsletters not found');
  });

  // getUserContacts
  it('getUserContacts returns MyListContactsResponse', async () => {
    apiMock.getUserContacts.mockResolvedValueOnce({ data: mockMyListContactsResponse } as any);
    const result = await service.getUserContacts();
    expect(result).toEqual(mockMyListContactsResponse);
  });
  it('getUserContactsOrFail returns MyListContactsResponse', async () => {
    apiMock.getUserContacts.mockResolvedValueOnce({ data: mockMyListContactsResponse } as any);
    const result = await service.getUserContactsOrFail();
    expect(result).toEqual(mockMyListContactsResponse);
  });
  it('getUserContactsOrFail throws error if undefined', async () => {
    apiMock.getUserContacts.mockResolvedValueOnce({} as any);
    await expect(service.getUserContactsOrFail()).rejects.toThrow('User contacts not found');
  });

  // checkUser
  it('checkUser returns UserCheckResponse', async () => {
    apiMock.checkUser.mockResolvedValueOnce({ data: mockUserCheckResponse } as any);
    const result = await service.checkUser('1234567890');
    expect(result).toEqual(mockUserCheckResponse);
  });
  it('checkUserOrFail returns UserCheckResponse', async () => {
    apiMock.checkUser.mockResolvedValueOnce({ data: mockUserCheckResponse } as any);
    const result = await service.checkUserOrFail('1234567890');
    expect(result).toEqual(mockUserCheckResponse);
  });
  it('checkUserOrFail throws error if undefined', async () => {
    apiMock.checkUser.mockResolvedValueOnce({} as any);
    await expect(service.checkUserOrFail('1234567890')).rejects.toThrow(
      "User check failed for phone '1234567890'",
    );
  });

  // getBusinessProfile
  it('getBusinessProfile returns BusinessProfileResponse', async () => {
    apiMock.getBusinessProfile.mockResolvedValueOnce({ data: mockBusinessProfileResponse } as any);
    const result = await service.getBusinessProfile('1234567890');
    expect(result).toEqual(mockBusinessProfileResponse);
  });
  it('getBusinessProfileOrFail returns BusinessProfileResponse', async () => {
    apiMock.getBusinessProfile.mockResolvedValueOnce({ data: mockBusinessProfileResponse } as any);
    const result = await service.getBusinessProfileOrFail('1234567890');
    expect(result).toEqual(mockBusinessProfileResponse);
  });
  it('getBusinessProfileOrFail throws error if undefined', async () => {
    apiMock.getBusinessProfile.mockResolvedValueOnce({} as any);
    await expect(service.getBusinessProfileOrFail('1234567890')).rejects.toThrow(
      "Business profile not found for phone '1234567890'",
    );
  });

  describe('createInstance', () => {
    it('creates an UserService instance with provided AxiosInstance', () => {
      const axiosMock = mock<AxiosInstance>();
      const serviceInstance = UserService.createInstance(axiosMock);
      expect(serviceInstance).toBeInstanceOf(UserService);
    });
  });
});
