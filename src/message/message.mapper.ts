import {
  MessageRevokeRequest,
  MessageDeleteRequest,
  MessageReactRequest,
  MessageUpdateRequest,
  MessageReadRequest,
  MessageStarRequest,
  MessageUnstarRequest,
  MessageResponse,
  MessageResponseDto,
  MessageRevokeDto,
  MessageDeleteDto,
  MessageReactDto,
  MessageUpdateDto,
  MessageReadDto,
  MessageStarDto,
  MessageUnstarDto
} from './message.types';

export class MessageMapper {
  /////////////////////////////////////////////////////////////////////////////
  // Request Mappers
  /////////////////////////////////////////////////////////////////////////////

  toMessageRevokeRequest(dto: MessageRevokeDto): MessageRevokeRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  toMessageDeleteRequest(dto: MessageDeleteDto): MessageDeleteRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  toMessageReactRequest(dto: MessageReactDto): MessageReactRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
      emoji: dto.emoji,
    };
  }

  toMessageUpdateRequest(dto: MessageUpdateDto): MessageUpdateRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
      message: dto.message,
    };
  }

  toMessageReadRequest(dto: MessageReadDto): MessageReadRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  toMessageStarRequest(dto: MessageStarDto): MessageStarRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  toMessageUnstarRequest(dto: MessageUnstarDto): MessageUnstarRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Response Mapper
  /////////////////////////////////////////////////////////////////////////////

  toMessageResponseDto(response: MessageResponse): MessageResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        messageId: response.results.message_id,
        status: response.results.status,
      },
    };
  }
}
