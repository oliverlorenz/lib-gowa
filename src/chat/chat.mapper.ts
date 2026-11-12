import {
  type ArchiveChatResponse,
  type ArchiveChatResponseDto,
  type ChatListResponse,
  type ChatMessagesResponse,
  type LabelChatResponse,
  type PinChatResponse,
  type SetDisappearingTimerResponse,
  type SetDisappearingTimerResponseDto,
  type ChatListResponseDto,
  type ChatMessagesResponseDto,
  type LabelChatResponseDto,
  type PinChatResponseDto,
} from './chat.types.js';

export class ChatMapper {
  public toChatListResponseDto(response: ChatListResponse): ChatListResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        data: response.results.data.map((chat) => ({
          jid: chat.jid,
          name: chat.name,
          lastMessageTime: chat.last_message_time,
          ephemeralExpiration: chat.ephemeral_expiration,
          createdAt: chat.created_at,
          updatedAt: chat.updated_at,
        })),
        pagination: {
          limit: response.results.pagination.limit,
          offset: response.results.pagination.offset,
          total: response.results.pagination.total,
        },
      },
    };
  }

  public toChatMessagesResponseDto(response: ChatMessagesResponse): ChatMessagesResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        data: response.results.data.map((msg) => ({
          id: msg.id,
          chatJid: msg.chat_jid,
          senderJid: msg.sender_jid,
          content: msg.content,
          timestamp: msg.timestamp,
          isFromMe: msg.is_from_me,
          mediaType: msg.media_type,
          filename: msg.filename,
          url: msg.url,
          fileLength: msg.file_length,
          createdAt: msg.created_at,
          updatedAt: msg.updated_at,
        })),
        pagination: {
          limit: response.results.pagination.limit,
          offset: response.results.pagination.offset,
          total: response.results.pagination.total,
        },
        chatInfo: {
          jid: response.results.chat_info.jid,
          name: response.results.chat_info.name,
          lastMessageTime: response.results.chat_info.last_message_time,
          ephemeralExpiration: response.results.chat_info.ephemeral_expiration,
          createdAt: response.results.chat_info.created_at,
          updatedAt: response.results.chat_info.updated_at,
        },
      },
    };
  }

  public toLabelChatResponseDto(response: LabelChatResponse): LabelChatResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        status: response.results.status,
        message: response.results.message,
        chatJid: response.results.chat_jid,
        labelId: response.results.label_id,
        labeled: response.results.labeled,
      },
    };
  }

  public toPinChatResponseDto(response: PinChatResponse): PinChatResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        status: response.results.status,
        message: response.results.message,
        chatJid: response.results.chat_jid,
        pinned: response.results.pinned,
      },
    };
  }

  public toArchiveChatResponseDto(response: ArchiveChatResponse): ArchiveChatResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        status: response.results.status,
        message: response.results.message,
        chatJid: response.results.chat_jid,
        archived: response.results.archived,
      },
    };
  }

  public toSetDisappearingTimerResponseDto(
    response: SetDisappearingTimerResponse,
  ): SetDisappearingTimerResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        status: response.results.status,
        message: response.results.message,
        chatJid: response.results.chat_jid,
        timerSeconds: response.results.timer_seconds,
      },
    };
  }
}
