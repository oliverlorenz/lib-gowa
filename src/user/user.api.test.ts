import { GowaUserApi } from './user.api';
import { Axios } from 'axios';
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

describe('GowaUserApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let api: GowaUserApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    api = new GowaUserApi(axiosMock);
  });

  it('should call /user/info and return UserInfoResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockUserInfoResponse });
    const response = await api.getUserInfo('1234567890');
    expect(axiosMock.get).toHaveBeenCalledWith('/user/info', { params: { phone: '1234567890' } });
    expect(response).toEqual({ data: mockUserInfoResponse });
  });

  it('should call /user/avatar and return UserAvatarResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockUserAvatarResponse });
    const response = await api.getUserAvatar('1234567890', true, false);
    expect(axiosMock.get).toHaveBeenCalledWith('/user/avatar', {
      params: { phone: '1234567890', is_preview: true, is_community: false },
    });
    expect(response).toEqual({ data: mockUserAvatarResponse });
  });

  it('should call /user/avatar POST and return avatar change response', async () => {
    const avatarFile = new File(['avatar'], 'avatar.jpg');
    axiosMock.post.mockResolvedValueOnce({
      data: { code: '200', message: 'ok', results: 'success' },
    });
    const response = await api.changeUserAvatar(avatarFile);
    expect(axiosMock.post).toHaveBeenCalledWith('/user/avatar', expect.any(FormData));
    expect(response).toEqual({ data: { code: '200', message: 'ok', results: 'success' } });
  });

  it('should call /user/pushname POST and return pushname change response', async () => {
    axiosMock.post.mockResolvedValueOnce({
      data: { code: '200', message: 'ok', results: 'success' },
    });
    const response = await api.changeUserPushName('NewName');
    expect(axiosMock.post).toHaveBeenCalledWith('/user/pushname', { push_name: 'NewName' });
    expect(response).toEqual({ data: { code: '200', message: 'ok', results: 'success' } });
  });

  it('should call /user/my/privacy and return UserPrivacyResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockUserPrivacyResponse });
    const response = await api.getUserPrivacy();
    expect(axiosMock.get).toHaveBeenCalledWith('/user/my/privacy');
    expect(response).toEqual({ data: mockUserPrivacyResponse });
  });

  it('should call /user/my/groups and return UserGroupResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockUserGroupResponse });
    const response = await api.getUserGroups();
    expect(axiosMock.get).toHaveBeenCalledWith('/user/my/groups');
    expect(response).toEqual({ data: mockUserGroupResponse });
  });

  it('should call /user/my/newsletters and return NewsletterResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockNewsletterResponse });
    const response = await api.getUserNewsletters();
    expect(axiosMock.get).toHaveBeenCalledWith('/user/my/newsletters');
    expect(response).toEqual({ data: mockNewsletterResponse });
  });

  it('should call /user/my/contacts and return MyListContactsResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockMyListContactsResponse });
    const response = await api.getUserContacts();
    expect(axiosMock.get).toHaveBeenCalledWith('/user/my/contacts');
    expect(response).toEqual({ data: mockMyListContactsResponse });
  });

  it('should call /user/check and return UserCheckResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockUserCheckResponse });
    const response = await api.checkUser('1234567890');
    expect(axiosMock.get).toHaveBeenCalledWith('/user/check', { params: { phone: '1234567890' } });
    expect(response).toEqual({ data: mockUserCheckResponse });
  });

  it('should call /user/business-profile and return BusinessProfileResponse', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockBusinessProfileResponse });
    const response = await api.getBusinessProfile('1234567890');
    expect(axiosMock.get).toHaveBeenCalledWith('/user/business-profile', {
      params: { phone: '1234567890' },
    });
    expect(response).toEqual({ data: mockBusinessProfileResponse });
  });
});
