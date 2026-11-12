import {
  type NewsletterResponseDto,
  type UnfollowNewsletterRequestDto,
  type NewsletterGenericResponseDto,
} from './newsletter.types.js';

export class NewsletterMapper {
  public toNewsletterResponseDto(response: NewsletterResponseDto): NewsletterResponseDto {
    return response;
  }

  public toUnfollowNewsletterRequestDto(newsletterId: string): UnfollowNewsletterRequestDto {
    return { newsletterId };
  }

  public toGenericResponseDto(
    response: NewsletterGenericResponseDto,
  ): NewsletterGenericResponseDto {
    return response;
  }
}
