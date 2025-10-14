import { NewsletterResponseDto, NewsletterDto, UnfollowNewsletterRequestDto, GenericResponseDto } from './newsletter.types';

export class NewsletterMapper {
  toNewsletterResponseDto(response: NewsletterResponseDto): NewsletterResponseDto {
    return response;
  }

  toUnfollowNewsletterRequestDto(newsletterId: string): UnfollowNewsletterRequestDto {
    return { newsletterId };
  }

  toGenericResponseDto(response: GenericResponseDto): GenericResponseDto {
    return response;
  }
}
