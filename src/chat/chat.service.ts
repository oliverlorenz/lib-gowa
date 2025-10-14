import { GowaChatApi } from './chat.api';
import { ChatMapper } from './chat.mapper';
import {
  ChatListResponseDto,
  ChatMessagesResponseDto,
  LabelChatRequest,
  LabelChatResponseDto,
  PinChatRequest,
  PinChatResponseDto
} from './chat.types';

export class GowaChatService {
  constructor(
    private readonly gowaChatApi: GowaChatApi,
    private readonly mapper: ChatMapper,
  ) {}

  /////////////////////////////////////////////////////////////////////////////
  // List Chats
  /////////////////////////////////////////////////////////////////////////////

  async listChats(params?: { limit?: number; offset?: number; search?: string; has_media?: boolean }): Promise<ChatListResponseDto | undefined> {
    const response = await this.gowaChatApi.listChats(params);
    return response.data ? this.mapper.toChatListResponseDto(response.data) : undefined;
  }

  async listChatsOrFail(params?: { limit?: number; offset?: number; search?: string; has_media?: boolean }): Promise<ChatListResponseDto> {
    const result = await this.listChats(params);
    if (!result) throw new Error('List chats failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get Chat Messages
  /////////////////////////////////////////////////////////////////////////////

  async getChatMessages(chatJid: string, params?: { limit?: number; offset?: number; start_time?: string; end_time?: string; media_only?: boolean; is_from_me?: boolean; search?: string }): Promise<ChatMessagesResponseDto | undefined> {
    const response = await this.gowaChatApi.getChatMessages(chatJid, params);
    return response.data ? this.mapper.toChatMessagesResponseDto(response.data) : undefined;
  }

  async getChatMessagesOrFail(chatJid: string, params?: { limit?: number; offset?: number; start_time?: string; end_time?: string; media_only?: boolean; is_from_me?: boolean; search?: string }): Promise<ChatMessagesResponseDto> {
    const result = await this.getChatMessages(chatJid, params);
    if (!result) throw new Error('Get chat messages failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Label Chat
  /////////////////////////////////////////////////////////////////////////////

  async labelChat(chatJid: string, payload: LabelChatRequest): Promise<LabelChatResponseDto | undefined> {
    const response = await this.gowaChatApi.labelChat(chatJid, payload);
    return response.data ? this.mapper.toLabelChatResponseDto(response.data) : undefined;
  }

  async labelChatOrFail(chatJid: string, payload: LabelChatRequest): Promise<LabelChatResponseDto> {
    const result = await this.labelChat(chatJid, payload);
    if (!result) throw new Error('Label chat failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Pin Chat
  /////////////////////////////////////////////////////////////////////////////

  async pinChat(chatJid: string, payload: PinChatRequest): Promise<PinChatResponseDto | undefined> {
    const response = await this.gowaChatApi.pinChat(chatJid, payload);
    return response.data ? this.mapper.toPinChatResponseDto(response.data) : undefined;
  }

  async pinChatOrFail(chatJid: string, payload: PinChatRequest): Promise<PinChatResponseDto> {
    const result = await this.pinChat(chatJid, payload);
    if (!result) throw new Error('Pin chat failed');
    return result;
  }
}
