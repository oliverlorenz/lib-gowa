import { GowaNewsletterApi } from './newsletter.api';
import { NewsletterMapper } from './newsletter.mapper';
import { NewsletterResponseDto, UnfollowNewsletterRequestDto, GenericResponseDto } from './newsletter.types';

export class GowaNewsletterService {
  constructor(
    private readonly gowaNewsletterApi: GowaNewsletterApi,
    private readonly mapper: NewsletterMapper,
  ) {}

  /////////////////////////////////////////////////////////////////////////////
  // Get My Newsletters
  /////////////////////////////////////////////////////////////////////////////

  async getMyNewsletters(): Promise<NewsletterResponseDto | undefined> {
    const response = await this.gowaNewsletterApi.getMyNewsletters();
    return response.data ? this.mapper.toNewsletterResponseDto(response.data) : undefined;
  }

  async getMyNewslettersOrFail(): Promise<NewsletterResponseDto> {
    const result = await this.getMyNewsletters();
    if (!result) throw new Error('Get newsletters failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Unfollow Newsletter
  /////////////////////////////////////////////////////////////////////////////

  async unfollowNewsletter(newsletterId: string): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaNewsletterApi.unfollowNewsletter(this.mapper.toUnfollowNewsletterRequestDto(newsletterId));
    return response.data ? this.mapper.toGenericResponseDto(response.data) : undefined;
  }

  async unfollowNewsletterOrFail(newsletterId: string): Promise<GenericResponseDto> {
    const result = await this.unfollowNewsletter(newsletterId);
    if (!result) throw new Error('Unfollow newsletter failed');
    return result;
  }
}
