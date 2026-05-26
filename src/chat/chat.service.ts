import { AxiosInstance } from 'axios';
import { ChatMapper } from './chat.mapper';
import {
  ArchiveChatRequest,
  ArchiveChatResponse,
  ArchiveChatResponseDto,
  ChatListResponse,
  ChatListResponseDto,
  ChatMessagesResponse,
  ChatMessagesResponseDto,
  LabelChatRequest,
  LabelChatResponse,
  LabelChatResponseDto,
  PinChatRequest,
  PinChatResponse,
  PinChatResponseDto,
  SetDisappearingTimerRequest,
  SetDisappearingTimerResponse,
  SetDisappearingTimerResponseDto,
} from './chat.types';

export class ChatService {
  constructor(
    private readonly axios: AxiosInstance,
    private readonly mapper: ChatMapper,
  ) {}

  public static create(axios: AxiosInstance): ChatService {
    return new ChatService(axios, new ChatMapper());
  }

  public async listChats(params?: {
    limit?: number;
    offset?: number;
    search?: string;
    has_media?: boolean;
  }): Promise<ChatListResponseDto | undefined> {
    const response = await this.axios.get<ChatListResponse>('/chats', { params });
    return response.data ? this.mapper.toChatListResponseDto(response.data) : undefined;
  }

  public async listChatsOrFail(params?: {
    limit?: number;
    offset?: number;
    search?: string;
    has_media?: boolean;
  }): Promise<ChatListResponseDto> {
    const result = await this.listChats(params);
    if (!result) throw new Error('List chats failed');
    return result;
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
  ): Promise<ChatMessagesResponseDto | undefined> {
    const response = await this.axios.get<ChatMessagesResponse>(`/chat/${chatJid}/messages`, {
      params,
    });
    return response.data ? this.mapper.toChatMessagesResponseDto(response.data) : undefined;
  }

  public async getChatMessagesOrFail(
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
  ): Promise<ChatMessagesResponseDto> {
    const result = await this.getChatMessages(chatJid, params);
    if (!result) throw new Error('Get chat messages failed');
    return result;
  }

  public async labelChat(
    chatJid: string,
    payload: LabelChatRequest,
  ): Promise<LabelChatResponseDto | undefined> {
    const response = await this.axios.post<LabelChatResponse>(`/chat/${chatJid}/label`, payload);
    return response.data ? this.mapper.toLabelChatResponseDto(response.data) : undefined;
  }

  public async labelChatOrFail(
    chatJid: string,
    payload: LabelChatRequest,
  ): Promise<LabelChatResponseDto> {
    const result = await this.labelChat(chatJid, payload);
    if (!result) throw new Error('Label chat failed');
    return result;
  }

  public async pinChat(
    chatJid: string,
    payload: PinChatRequest,
  ): Promise<PinChatResponseDto | undefined> {
    const response = await this.axios.post<PinChatResponse>(`/chat/${chatJid}/pin`, payload);
    return response.data ? this.mapper.toPinChatResponseDto(response.data) : undefined;
  }

  public async pinChatOrFail(
    chatJid: string,
    payload: PinChatRequest,
  ): Promise<PinChatResponseDto> {
    const result = await this.pinChat(chatJid, payload);
    if (!result) throw new Error('Pin chat failed');
    return result;
  }

  public async archiveChat(
    chatJid: string,
    payload: ArchiveChatRequest,
  ): Promise<ArchiveChatResponseDto | undefined> {
    const response = await this.axios.post<ArchiveChatResponse>(
      `/chat/${chatJid}/archive`,
      payload,
    );
    return response.data ? this.mapper.toArchiveChatResponseDto(response.data) : undefined;
  }

  public async archiveChatOrFail(
    chatJid: string,
    payload: ArchiveChatRequest,
  ): Promise<ArchiveChatResponseDto> {
    const result = await this.archiveChat(chatJid, payload);
    if (!result) throw new Error('Archive chat failed');
    return result;
  }

  public async setDisappearingTimer(
    chatJid: string,
    payload: SetDisappearingTimerRequest,
  ): Promise<SetDisappearingTimerResponseDto | undefined> {
    const response = await this.axios.post<SetDisappearingTimerResponse>(
      `/chat/${chatJid}/disappearing`,
      payload,
    );
    return response.data
      ? this.mapper.toSetDisappearingTimerResponseDto(response.data)
      : undefined;
  }

  public async setDisappearingTimerOrFail(
    chatJid: string,
    payload: SetDisappearingTimerRequest,
  ): Promise<SetDisappearingTimerResponseDto> {
    const result = await this.setDisappearingTimer(chatJid, payload);
    if (!result) throw new Error('Set disappearing timer failed');
    return result;
  }
}
