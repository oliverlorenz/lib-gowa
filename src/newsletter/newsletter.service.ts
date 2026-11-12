import { type AxiosInstance } from 'axios';
import { NewsletterMapper } from './newsletter.mapper.js';
import {
  type NewsletterResponseDto,
  type NewsletterGenericResponseDto,
} from './newsletter.types.js';

export class NewsletterService {
  public static create(axios: AxiosInstance): NewsletterService {
    return new NewsletterService(axios, new NewsletterMapper());
  }

  constructor(
    private readonly axios: AxiosInstance,
    private readonly mapper: NewsletterMapper,
  ) {}

  public async getMyNewsletters(): Promise<NewsletterResponseDto | undefined> {
    const response = await this.axios.get('/user/my/newsletters');
    return response.data !== undefined
      ? this.mapper.toNewsletterResponseDto(response.data)
      : undefined;
  }

  public async getMyNewslettersOrFail(): Promise<NewsletterResponseDto> {
    const result = await this.getMyNewsletters();
    if (!result) throw new Error('Get newsletters failed');
    return result;
  }

  public async unfollowNewsletter(
    newsletterId: string,
  ): Promise<NewsletterGenericResponseDto | undefined> {
    const payload = this.mapper.toUnfollowNewsletterRequestDto(newsletterId);
    const response = await this.axios.post('/newsletter/unfollow', payload);
    return response.data !== undefined
      ? this.mapper.toGenericResponseDto(response.data)
      : undefined;
  }

  public async unfollowNewsletterOrFail(
    newsletterId: string,
  ): Promise<NewsletterGenericResponseDto> {
    const result = await this.unfollowNewsletter(newsletterId);
    if (!result) throw new Error('Unfollow newsletter failed');
    return result;
  }
}
