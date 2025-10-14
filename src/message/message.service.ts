import { MessageApi } from './message.api';
import { MessageMapper } from './message.mapper';
import {
  MessageRevokeDto,
  MessageDeleteDto,
  MessageReactDto,
  MessageUpdateDto,
  MessageReadDto,
  MessageStarDto,
  MessageUnstarDto,
  MessageResponseDto
} from './message.types';

export class MessageService {
  constructor(
    private readonly messageApi: MessageApi,
    private readonly mapper: MessageMapper,
  ) {}

  /////////////////////////////////////////////////////////////////////////////
  // Revoke Message
  /////////////////////////////////////////////////////////////////////////////

  async revokeMessage(dto: MessageRevokeDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.revokeMessage(dto.messageId, this.mapper.toMessageRevokeRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async revokeMessageOrFail(dto: MessageRevokeDto): Promise<MessageResponseDto> {
    const result = await this.revokeMessage(dto);
    if (!result) throw new Error('Revoke message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Delete Message
  /////////////////////////////////////////////////////////////////////////////

  async deleteMessage(dto: MessageDeleteDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.deleteMessage(dto.messageId, this.mapper.toMessageDeleteRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async deleteMessageOrFail(dto: MessageDeleteDto): Promise<MessageResponseDto> {
    const result = await this.deleteMessage(dto);
    if (!result) throw new Error('Delete message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // React to Message
  /////////////////////////////////////////////////////////////////////////////

  async reactMessage(dto: MessageReactDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.reactMessage(dto.messageId, this.mapper.toMessageReactRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async reactMessageOrFail(dto: MessageReactDto): Promise<MessageResponseDto> {
    const result = await this.reactMessage(dto);
    if (!result) throw new Error('React to message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Update Message
  /////////////////////////////////////////////////////////////////////////////

  async updateMessage(dto: MessageUpdateDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.updateMessage(dto.messageId, this.mapper.toMessageUpdateRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async updateMessageOrFail(dto: MessageUpdateDto): Promise<MessageResponseDto> {
    const result = await this.updateMessage(dto);
    if (!result) throw new Error('Update message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Read Message
  /////////////////////////////////////////////////////////////////////////////

  async readMessage(dto: MessageReadDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.readMessage(dto.messageId, this.mapper.toMessageReadRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async readMessageOrFail(dto: MessageReadDto): Promise<MessageResponseDto> {
    const result = await this.readMessage(dto);
    if (!result) throw new Error('Read message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Star Message
  /////////////////////////////////////////////////////////////////////////////

  async starMessage(dto: MessageStarDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.starMessage(dto.messageId, this.mapper.toMessageStarRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async starMessageOrFail(dto: MessageStarDto): Promise<MessageResponseDto> {
    const result = await this.starMessage(dto);
    if (!result) throw new Error('Star message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Unstar Message
  /////////////////////////////////////////////////////////////////////////////

  async unstarMessage(dto: MessageUnstarDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.unstarMessage(dto.messageId, this.mapper.toMessageUnstarRequest(dto));
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  async unstarMessageOrFail(dto: MessageUnstarDto): Promise<MessageResponseDto> {
    const result = await this.unstarMessage(dto);
    if (!result) throw new Error('Unstar message failed');
    return result;
  }
}
