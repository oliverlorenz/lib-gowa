import {
  type MessageDownloadResponse,
  type MessageDownloadResponseDto,
  type MessageRevokeRequest,
  type MessageDeleteRequest,
  type MessageReactRequest,
  type MessageUpdateRequest,
  type MessageReadRequest,
  type MessageStarRequest,
  type MessageUnstarRequest,
  type MessageResponse,
  type MessageResponseDto,
  type MessageRevokeDto,
  type MessageDeleteDto,
  type MessageReactDto,
  type MessageUpdateDto,
  type MessageReadDto,
  type MessageStarDto,
  type MessageUnstarDto,
} from './message.types.js';

export class MessageMapper {
  /////////////////////////////////////////////////////////////////////////////
  // Request Mappers
  /////////////////////////////////////////////////////////////////////////////

  public toMessageRevokeRequest(dto: MessageRevokeDto): MessageRevokeRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  public toMessageDeleteRequest(dto: MessageDeleteDto): MessageDeleteRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  public toMessageReactRequest(dto: MessageReactDto): MessageReactRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
      emoji: dto.emoji,
    };
  }

  public toMessageUpdateRequest(dto: MessageUpdateDto): MessageUpdateRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
      message: dto.message,
    };
  }

  public toMessageReadRequest(dto: MessageReadDto): MessageReadRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  public toMessageStarRequest(dto: MessageStarDto): MessageStarRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  public toMessageUnstarRequest(dto: MessageUnstarDto): MessageUnstarRequest {
    return {
      message_id: dto.messageId,
      phone: dto.phone,
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Response Mapper
  /////////////////////////////////////////////////////////////////////////////

  public toMessageResponseDto(response: MessageResponse): MessageResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        messageId: response.results.message_id,
        status: response.results.status,
      },
    };
  }

  public toMessageDownloadResponseDto(
    response: MessageDownloadResponse,
  ): MessageDownloadResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        status: response.results.status,
        mimeType: response.results.mime_type,
        fileSize: response.results.file_size,
        fileName: response.results.file_name,
        data: response.results.data,
      },
    };
  }
}
