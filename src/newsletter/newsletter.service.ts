import { AxiosInstance } from 'axios';
import { NewsletterApi } from './newsletter.api';
import { NewsletterMapper } from './newsletter.mapper';
import { NewsletterResponseDto, NewsletterGenericResponseDto } from './newsletter.types';

export class NewsletterService {
  constructor(
    private readonly gowaNewsletterApi: NewsletterApi,
    private readonly mapper: NewsletterMapper,
  ) {}

  public static createInstance(axios: AxiosInstance): NewsletterService {
    return new NewsletterService(new NewsletterApi(axios), new NewsletterMapper());
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get My Newsletters
  /////////////////////////////////////////////////////////////////////////////

  public async getMyNewsletters(): Promise<NewsletterResponseDto | undefined> {
    const response = await this.gowaNewsletterApi.getMyNewsletters();
    return response.data ? this.mapper.toNewsletterResponseDto(response.data) : undefined;
  }

  public async getMyNewslettersOrFail(): Promise<NewsletterResponseDto> {
    const result = await this.getMyNewsletters();
    if (!result) throw new Error('Get newsletters failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Unfollow Newsletter
  /////////////////////////////////////////////////////////////////////////////

  public async unfollowNewsletter(
    newsletterId: string,
  ): Promise<NewsletterGenericResponseDto | undefined> {
    const response = await this.gowaNewsletterApi.unfollowNewsletter(
      this.mapper.toUnfollowNewsletterRequestDto(newsletterId),
    );
    return response.data ? this.mapper.toGenericResponseDto(response.data) : undefined;
  }

  public async unfollowNewsletterOrFail(
    newsletterId: string,
  ): Promise<NewsletterGenericResponseDto> {
    const result = await this.unfollowNewsletter(newsletterId);
    if (!result) throw new Error('Unfollow newsletter failed');
    return result;
  }
}
