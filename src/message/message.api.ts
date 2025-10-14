import { Axios, AxiosResponse } from 'axios';
import {
  MessageRevokeRequest,
  MessageDeleteRequest,
  MessageReactRequest,
  MessageUpdateRequest,
  MessageReadRequest,
  MessageStarRequest,
  MessageUnstarRequest,
  MessageResponse
} from './message.types';

export class MessageApi {
  constructor(private axios: Axios) {}

  async revokeMessage(messageId: string, payload: MessageRevokeRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/revoke`, payload);
  }

  async deleteMessage(messageId: string, payload: MessageDeleteRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/delete`, payload);
  }

  async reactMessage(messageId: string, payload: MessageReactRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/reaction`, payload);
  }

  async updateMessage(messageId: string, payload: MessageUpdateRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/update`, payload);
  }

  async readMessage(messageId: string, payload: MessageReadRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/read`, payload);
  }

  async starMessage(messageId: string, payload: MessageStarRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/star`, payload);
  }

  async unstarMessage(messageId: string, payload: MessageUnstarRequest): Promise<AxiosResponse<MessageResponse>> {
    return await this.axios.post<MessageResponse>(`/message/${messageId}/unstar`, payload);
  }
}
