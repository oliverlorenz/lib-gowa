import { Axios, AxiosResponse } from 'axios';
import {
  NewsletterResponseDto,
  UnfollowNewsletterRequestDto,
  NewsletterGenericResponseDto,
} from './newsletter.types';

export class NewsletterApi {
  constructor(private axios: Axios) {}

  public async getMyNewsletters(): Promise<AxiosResponse<NewsletterResponseDto>> {
    return await this.axios.get<NewsletterResponseDto>('/user/my/newsletters');
  }

  public async unfollowNewsletter(
    payload: UnfollowNewsletterRequestDto,
  ): Promise<AxiosResponse<NewsletterGenericResponseDto>> {
    return await this.axios.post<NewsletterGenericResponseDto>('/newsletter/unfollow', payload);
  }
}
