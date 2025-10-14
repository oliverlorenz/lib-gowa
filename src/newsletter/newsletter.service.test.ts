import { NewsletterService } from './newsletter.service';
import { NewsletterApi } from './newsletter.api';
import { NewsletterMapper } from './newsletter.mapper';
import { mock } from 'jest-mock-extended';
import {
  mockNewsletterResponse,
  mockUnfollowNewsletterRequest,
  mockGenericResponse,
} from './newsletter.mocks';
import { AxiosInstance } from 'axios';

describe('GowaNewsletterService', () => {
  let apiMock: jest.Mocked<NewsletterApi>;
  let mapperMock: jest.Mocked<NewsletterMapper>;
  let service: NewsletterService;

  beforeEach(() => {
    apiMock = mock<NewsletterApi>();
    mapperMock = mock<NewsletterMapper>();
    service = new NewsletterService(apiMock, mapperMock);
  });

  // getMyNewsletters
  it('getMyNewsletters returns NewsletterResponseDto', async () => {
    apiMock.getMyNewsletters.mockResolvedValueOnce({ data: mockNewsletterResponse } as any);
    mapperMock.toNewsletterResponseDto.mockReturnValueOnce(mockNewsletterResponse);
    const result = await service.getMyNewsletters();
    expect(result).toEqual(mockNewsletterResponse);
  });
  it('getMyNewslettersOrFail returns NewsletterResponseDto', async () => {
    apiMock.getMyNewsletters.mockResolvedValueOnce({ data: mockNewsletterResponse } as any);
    mapperMock.toNewsletterResponseDto.mockReturnValueOnce(mockNewsletterResponse);
    const result = await service.getMyNewslettersOrFail();
    expect(result).toEqual(mockNewsletterResponse);
  });
  it('getMyNewslettersOrFail throws error if undefined', async () => {
    apiMock.getMyNewsletters.mockResolvedValueOnce({} as any);
    mapperMock.toNewsletterResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.getMyNewslettersOrFail()).rejects.toThrow('Get newsletters failed');
  });

  // unfollowNewsletter
  it('unfollowNewsletter returns GenericResponseDto', async () => {
    apiMock.unfollowNewsletter.mockResolvedValueOnce({ data: mockGenericResponse } as any);
    mapperMock.toUnfollowNewsletterRequestDto.mockReturnValueOnce(mockUnfollowNewsletterRequest);
    mapperMock.toGenericResponseDto.mockReturnValueOnce(mockGenericResponse);
    const result = await service.unfollowNewsletter('newsletter1');
    expect(result).toEqual(mockGenericResponse);
  });
  it('unfollowNewsletterOrFail returns GenericResponseDto', async () => {
    apiMock.unfollowNewsletter.mockResolvedValueOnce({ data: mockGenericResponse } as any);
    mapperMock.toUnfollowNewsletterRequestDto.mockReturnValueOnce(mockUnfollowNewsletterRequest);
    mapperMock.toGenericResponseDto.mockReturnValueOnce(mockGenericResponse);
    const result = await service.unfollowNewsletterOrFail('newsletter1');
    expect(result).toEqual(mockGenericResponse);
  });
  it('unfollowNewsletterOrFail throws error if undefined', async () => {
    apiMock.unfollowNewsletter.mockResolvedValueOnce({} as any);
    mapperMock.toUnfollowNewsletterRequestDto.mockReturnValueOnce(mockUnfollowNewsletterRequest);
    mapperMock.toGenericResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.unfollowNewsletterOrFail('newsletter1')).rejects.toThrow(
      'Unfollow newsletter failed',
    );
  });

  describe('createInstance', () => {
    it('creates an NewsletterService instance with provided AxiosInstance', () => {
      const axiosMock = mock<AxiosInstance>();
      const serviceInstance = NewsletterService.createInstance(axiosMock);
      expect(serviceInstance).toBeInstanceOf(NewsletterService);
    });
  });
});
