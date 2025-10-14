import { GowaNewsletterApi } from './newsletter.api';
import { Axios } from 'axios';
import { mock } from 'jest-mock-extended';
import {
  mockNewsletterResponse,
  mockUnfollowNewsletterRequest,
  mockGenericResponse,
} from './newsletter.mocks';

describe('GowaNewsletterApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let api: GowaNewsletterApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    api = new GowaNewsletterApi(axiosMock);
  });

  it('should call /user/my/newsletters and return NewsletterResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockNewsletterResponse });
    const response = await api.getMyNewsletters();
    expect(axiosMock.get).toHaveBeenCalledWith('/user/my/newsletters');
    expect(response).toEqual({ data: mockNewsletterResponse });
  });

  it('should call /newsletter/unfollow and return GenericResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockGenericResponse });
    const response = await api.unfollowNewsletter(mockUnfollowNewsletterRequest);
    expect(axiosMock.post).toHaveBeenCalledWith(
      '/newsletter/unfollow',
      mockUnfollowNewsletterRequest,
    );
    expect(response).toEqual({ data: mockGenericResponse });
  });
});
