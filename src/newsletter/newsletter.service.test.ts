import { beforeEach, describe, expect, it, type Mocked } from 'vitest';
import { NewsletterService } from './newsletter.service.js';
import { NewsletterMapper } from './newsletter.mapper.js';
import { mock } from 'vitest-mock-extended';
import {
  mockNewsletterResponse,
  mockUnfollowNewsletterRequest,
  mockGenericResponse,
} from './newsletter.mocks.js';
import { AxiosInstance } from 'axios';

describe('GowaNewsletterService', () => {
  let axiosMock: Mocked<AxiosInstance>;
  let mapperMock: Mocked<NewsletterMapper>;
  let service: NewsletterService;

  beforeEach(() => {
    axiosMock = mock<AxiosInstance>();
    mapperMock = mock<NewsletterMapper>();
    service = new NewsletterService(axiosMock, mapperMock);
  });

  // getMyNewsletters
  it('getMyNewsletters returns NewsletterResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockNewsletterResponse } as any);
    mapperMock.toNewsletterResponseDto.mockReturnValueOnce(mockNewsletterResponse);
    const result = await service.getMyNewsletters();
    expect(result).toEqual(mockNewsletterResponse);
  });
  it('getMyNewslettersOrFail returns NewsletterResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockNewsletterResponse } as any);
    mapperMock.toNewsletterResponseDto.mockReturnValueOnce(mockNewsletterResponse);
    const result = await service.getMyNewslettersOrFail();
    expect(result).toEqual(mockNewsletterResponse);
  });
  it('getMyNewslettersOrFail throws error if undefined', async () => {
    axiosMock.get.mockResolvedValueOnce({} as any);
    mapperMock.toNewsletterResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.getMyNewslettersOrFail()).rejects.toThrow('Get newsletters failed');
  });

  // unfollowNewsletter
  it('unfollowNewsletter returns GenericResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockGenericResponse } as any);
    mapperMock.toUnfollowNewsletterRequestDto.mockReturnValueOnce(mockUnfollowNewsletterRequest);
    mapperMock.toGenericResponseDto.mockReturnValueOnce(mockGenericResponse);
    const result = await service.unfollowNewsletter('newsletter1');
    expect(result).toEqual(mockGenericResponse);
  });
  it('unfollowNewsletterOrFail returns GenericResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockGenericResponse } as any);
    mapperMock.toUnfollowNewsletterRequestDto.mockReturnValueOnce(mockUnfollowNewsletterRequest);
    mapperMock.toGenericResponseDto.mockReturnValueOnce(mockGenericResponse);
    const result = await service.unfollowNewsletterOrFail('newsletter1');
    expect(result).toEqual(mockGenericResponse);
  });
  it('unfollowNewsletterOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toUnfollowNewsletterRequestDto.mockReturnValueOnce(mockUnfollowNewsletterRequest);
    mapperMock.toGenericResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.unfollowNewsletterOrFail('newsletter1')).rejects.toThrow(
      'Unfollow newsletter failed',
    );
  });

  describe('create', () => {
    it('creates an NewsletterService instance with provided AxiosInstance', () => {
      const axiosInstance = mock<AxiosInstance>();
      const serviceInstance = NewsletterService.create(axiosInstance);
      expect(serviceInstance).toBeInstanceOf(NewsletterService);
    });
  });
});
