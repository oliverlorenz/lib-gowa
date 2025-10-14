import {
  NewsletterResponseDto,
  UnfollowNewsletterRequestDto,
  GenericResponseDto,
} from './newsletter.types';

export class NewsletterMapper {
  public toNewsletterResponseDto(response: NewsletterResponseDto): NewsletterResponseDto {
    return response;
  }

  public toUnfollowNewsletterRequestDto(newsletterId: string): UnfollowNewsletterRequestDto {
    return { newsletterId };
  }

  public toGenericResponseDto(response: GenericResponseDto): GenericResponseDto {
    return response;
  }
}
