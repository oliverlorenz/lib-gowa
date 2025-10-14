import { Axios, AxiosResponse } from 'axios';
import {
  ChatListResponse,
  ChatMessagesResponse,
  LabelChatRequest,
  LabelChatResponse,
  PinChatRequest,
  PinChatResponse,
} from './chat.types';

export class GowaChatApi {
  constructor(private axios: Axios) {}

  public async listChats(params?: {
    limit?: number;
    offset?: number;
    search?: string;
    has_media?: boolean;
  }): Promise<AxiosResponse<ChatListResponse>> {
    return await this.axios.get<ChatListResponse>('/chats', { params });
  }

  public async getChatMessages(
    chatJid: string,
    params?: {
      limit?: number;
      offset?: number;
      start_time?: string;
      end_time?: string;
      media_only?: boolean;
      is_from_me?: boolean;
      search?: string;
    },
  ): Promise<AxiosResponse<ChatMessagesResponse>> {
    return await this.axios.get<ChatMessagesResponse>(`/chat/${chatJid}/messages`, { params });
  }

  public async labelChat(
    chatJid: string,
    payload: LabelChatRequest,
  ): Promise<AxiosResponse<LabelChatResponse>> {
    return await this.axios.post<LabelChatResponse>(`/chat/${chatJid}/label`, payload);
  }

  public async pinChat(
    chatJid: string,
    payload: PinChatRequest,
  ): Promise<AxiosResponse<PinChatResponse>> {
    return await this.axios.post<PinChatResponse>(`/chat/${chatJid}/pin`, payload);
  }
}
