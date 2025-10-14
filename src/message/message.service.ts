import { AxiosInstance } from 'axios';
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
  MessageResponseDto,
} from './message.types';

export class MessageService {
  constructor(
    private readonly messageApi: MessageApi,
    private readonly mapper: MessageMapper,
  ) {}

  public static createInstance(axios: AxiosInstance): MessageService {
    return new MessageService(new MessageApi(axios), new MessageMapper());
  }

  /////////////////////////////////////////////////////////////////////////////
  // Revoke Message
  /////////////////////////////////////////////////////////////////////////////

  public async revokeMessage(dto: MessageRevokeDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.revokeMessage(
      dto.messageId,
      this.mapper.toMessageRevokeRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async revokeMessageOrFail(dto: MessageRevokeDto): Promise<MessageResponseDto> {
    const result = await this.revokeMessage(dto);
    if (!result) throw new Error('Revoke message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Delete Message
  /////////////////////////////////////////////////////////////////////////////

  public async deleteMessage(dto: MessageDeleteDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.deleteMessage(
      dto.messageId,
      this.mapper.toMessageDeleteRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async deleteMessageOrFail(dto: MessageDeleteDto): Promise<MessageResponseDto> {
    const result = await this.deleteMessage(dto);
    if (!result) throw new Error('Delete message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // React to Message
  /////////////////////////////////////////////////////////////////////////////

  public async reactMessage(dto: MessageReactDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.reactMessage(
      dto.messageId,
      this.mapper.toMessageReactRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async reactMessageOrFail(dto: MessageReactDto): Promise<MessageResponseDto> {
    const result = await this.reactMessage(dto);
    if (!result) throw new Error('React to message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Update Message
  /////////////////////////////////////////////////////////////////////////////

  public async updateMessage(dto: MessageUpdateDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.updateMessage(
      dto.messageId,
      this.mapper.toMessageUpdateRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async updateMessageOrFail(dto: MessageUpdateDto): Promise<MessageResponseDto> {
    const result = await this.updateMessage(dto);
    if (!result) throw new Error('Update message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Read Message
  /////////////////////////////////////////////////////////////////////////////

  public async readMessage(dto: MessageReadDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.readMessage(
      dto.messageId,
      this.mapper.toMessageReadRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async readMessageOrFail(dto: MessageReadDto): Promise<MessageResponseDto> {
    const result = await this.readMessage(dto);
    if (!result) throw new Error('Read message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Star Message
  /////////////////////////////////////////////////////////////////////////////

  public async starMessage(dto: MessageStarDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.starMessage(
      dto.messageId,
      this.mapper.toMessageStarRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async starMessageOrFail(dto: MessageStarDto): Promise<MessageResponseDto> {
    const result = await this.starMessage(dto);
    if (!result) throw new Error('Star message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Unstar Message
  /////////////////////////////////////////////////////////////////////////////

  public async unstarMessage(dto: MessageUnstarDto): Promise<MessageResponseDto | undefined> {
    const response = await this.messageApi.unstarMessage(
      dto.messageId,
      this.mapper.toMessageUnstarRequest(dto),
    );
    return response.data ? this.mapper.toMessageResponseDto(response.data) : undefined;
  }

  public async unstarMessageOrFail(dto: MessageUnstarDto): Promise<MessageResponseDto> {
    const result = await this.unstarMessage(dto);
    if (!result) throw new Error('Unstar message failed');
    return result;
  }
}
