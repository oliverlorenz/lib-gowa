import { type AxiosInstance } from 'axios';
import { MessageMapper } from './message.mapper.js';
import {
  type MessageDownloadResponse,
  type MessageDownloadResponseDto,
  type MessageRevokeDto,
  type MessageRevokeRequest,
  type MessageDeleteDto,
  type MessageDeleteRequest,
  type MessageReactDto,
  type MessageReactRequest,
  type MessageUpdateDto,
  type MessageUpdateRequest,
  type MessageReadDto,
  type MessageReadRequest,
  type MessageStarDto,
  type MessageStarRequest,
  type MessageUnstarDto,
  type MessageUnstarRequest,
  type MessageResponse,
  type MessageResponseDto,
} from './message.types.js';

export class MessageService {
  public static create(axios: AxiosInstance): MessageService {
    return new MessageService(axios, new MessageMapper());
  }

  constructor(
    private readonly axios: AxiosInstance,
    private readonly mapper: MessageMapper,
  ) {}

  public async revokeMessage(dto: MessageRevokeDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageRevokeRequest = this.mapper.toMessageRevokeRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/revoke`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async revokeMessageOrFail(dto: MessageRevokeDto): Promise<MessageResponseDto> {
    const result = await this.revokeMessage(dto);
    if (!result) throw new Error('Revoke message failed');
    return result;
  }

  public async deleteMessage(dto: MessageDeleteDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageDeleteRequest = this.mapper.toMessageDeleteRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/delete`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async deleteMessageOrFail(dto: MessageDeleteDto): Promise<MessageResponseDto> {
    const result = await this.deleteMessage(dto);
    if (!result) throw new Error('Delete message failed');
    return result;
  }

  public async reactMessage(dto: MessageReactDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageReactRequest = this.mapper.toMessageReactRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/reaction`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async reactMessageOrFail(dto: MessageReactDto): Promise<MessageResponseDto> {
    const result = await this.reactMessage(dto);
    if (!result) throw new Error('React to message failed');
    return result;
  }

  public async updateMessage(dto: MessageUpdateDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageUpdateRequest = this.mapper.toMessageUpdateRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/update`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async updateMessageOrFail(dto: MessageUpdateDto): Promise<MessageResponseDto> {
    const result = await this.updateMessage(dto);
    if (!result) throw new Error('Update message failed');
    return result;
  }

  public async readMessage(dto: MessageReadDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageReadRequest = this.mapper.toMessageReadRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/read`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async readMessageOrFail(dto: MessageReadDto): Promise<MessageResponseDto> {
    const result = await this.readMessage(dto);
    if (!result) throw new Error('Read message failed');
    return result;
  }

  public async starMessage(dto: MessageStarDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageStarRequest = this.mapper.toMessageStarRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/star`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async starMessageOrFail(dto: MessageStarDto): Promise<MessageResponseDto> {
    const result = await this.starMessage(dto);
    if (!result) throw new Error('Star message failed');
    return result;
  }

  public async unstarMessage(dto: MessageUnstarDto): Promise<MessageResponseDto | undefined> {
    const payload: MessageUnstarRequest = this.mapper.toMessageUnstarRequest(dto);
    const response = await this.axios.post<MessageResponse>(
      `/message/${dto.messageId}/unstar`,
      payload,
    );
    return this.mapper.toMessageResponseDto(response.data);
  }

  public async unstarMessageOrFail(dto: MessageUnstarDto): Promise<MessageResponseDto> {
    const result = await this.unstarMessage(dto);
    if (!result) throw new Error('Unstar message failed');
    return result;
  }

  public async downloadMessageMedia(
    messageId: string,
    phone: string,
  ): Promise<MessageDownloadResponseDto | undefined> {
    const response = await this.axios.get<MessageDownloadResponse>(
      `/message/${messageId}/download`,
      { params: { phone } },
    );
    return this.mapper.toMessageDownloadResponseDto(response.data);
  }

  public async downloadMessageMediaOrFail(
    messageId: string,
    phone: string,
  ): Promise<MessageDownloadResponseDto> {
    const result = await this.downloadMessageMedia(messageId, phone);
    if (!result) throw new Error('Download message media failed');
    return result;
  }
}
