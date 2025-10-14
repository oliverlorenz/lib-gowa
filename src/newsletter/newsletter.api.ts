import { Axios, AxiosResponse } from 'axios';
import {
  NewsletterResponseDto,
  UnfollowNewsletterRequestDto,
  GenericResponseDto,
} from './newsletter.types';

export class GowaNewsletterApi {
  constructor(private axios: Axios) {}

  public async getMyNewsletters(): Promise<AxiosResponse<NewsletterResponseDto>> {
    return await this.axios.get<NewsletterResponseDto>('/user/my/newsletters');
  }

  public async unfollowNewsletter(
    payload: UnfollowNewsletterRequestDto,
  ): Promise<AxiosResponse<GenericResponseDto>> {
    return await this.axios.post<GenericResponseDto>('/newsletter/unfollow', payload);
  }
}
