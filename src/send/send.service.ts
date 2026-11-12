import { type AxiosInstance } from 'axios';
import { SendMapper } from './send.mapper.js';
import {
  type SendAudioByBlobDto,
  type SendAudioByUrlDto,
  type SendChatPresenceDto,
  type SendContactDto,
  type SendFileByBlobDto,
  type SendImageByBlobDto,
  type SendImageByUrlDto,
  type SendLinkDto,
  type SendLocationDto,
  type SendMessageDto,
  type SendPollDto,
  type SendPresenceDto,
  type SendResponseDto,
  type SendStickerByBlobDto,
  type SendStickerByUrlDto,
  type SendVideoByBlobDto,
  type SendVideoByUrlDto,
} from './send.types.js';

export class SendService {
  public static create(axios: AxiosInstance): SendService {
    return new SendService(axios, new SendMapper());
  }

  constructor(
    private readonly axios: AxiosInstance,
    private readonly mapper: SendMapper,
  ) {}

  public async sendMessage(dto: SendMessageDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/message', this.mapper.toSendMessageRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendMessageOrFail(dto: SendMessageDto): Promise<SendResponseDto> {
    const result = await this.sendMessage(dto);
    if (!result) throw new Error('Send message failed');
    return result;
  }

  public async sendImageByBlob(dto: SendImageByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/image',
      this.mapper.toSendImageByBlobRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendImageByBlobOrFail(dto: SendImageByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendImageByBlob(dto);
    if (!result) throw new Error('Send image by blob failed');
    return result;
  }

  public async sendImageByUrl(dto: SendImageByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/image', this.mapper.toSendImageByUrlRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendImageByUrlOrFail(dto: SendImageByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendImageByUrl(dto);
    if (!result) throw new Error('Send image by URL failed');
    return result;
  }

  public async sendAudioByBlob(dto: SendAudioByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/audio',
      this.mapper.toSendAudioByBlobRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendAudioByBlobOrFail(dto: SendAudioByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendAudioByBlob(dto);
    if (!result) throw new Error('Send audio by blob failed');
    return result;
  }

  public async sendAudioByUrl(dto: SendAudioByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/audio', this.mapper.toSendAudioByUrlRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendAudioByUrlOrFail(dto: SendAudioByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendAudioByUrl(dto);
    if (!result) throw new Error('Send audio by URL failed');
    return result;
  }

  public async sendFileByBlob(dto: SendFileByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/file', this.mapper.toSendFileByBlobRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendFileByBlobOrFail(dto: SendFileByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendFileByBlob(dto);
    if (!result) throw new Error('Send file by blob failed');
    return result;
  }

  public async sendStickerByBlob(dto: SendStickerByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/sticker',
      this.mapper.toSendStickerByBlobRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendStickerByBlobOrFail(dto: SendStickerByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendStickerByBlob(dto);
    if (!result) throw new Error('Send sticker by blob failed');
    return result;
  }

  public async sendStickerByUrl(dto: SendStickerByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/sticker',
      this.mapper.toSendStickerByUrlRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendStickerByUrlOrFail(dto: SendStickerByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendStickerByUrl(dto);
    if (!result) throw new Error('Send sticker by URL failed');
    return result;
  }

  public async sendVideoByBlob(dto: SendVideoByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/video',
      this.mapper.toSendVideoByBlobRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendVideoByBlobOrFail(dto: SendVideoByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendVideoByBlob(dto);
    if (!result) throw new Error('Send video by blob failed');
    return result;
  }

  public async sendVideoByUrl(dto: SendVideoByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/video', this.mapper.toSendVideoByUrlRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendVideoByUrlOrFail(dto: SendVideoByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendVideoByUrl(dto);
    if (!result) throw new Error('Send video by URL failed');
    return result;
  }

  public async sendContact(dto: SendContactDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/contact', this.mapper.toSendContactRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendContactOrFail(dto: SendContactDto): Promise<SendResponseDto> {
    const result = await this.sendContact(dto);
    if (!result) throw new Error('Send contact failed');
    return result;
  }

  public async sendLink(dto: SendLinkDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/link', this.mapper.toSendLinkRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendLinkOrFail(dto: SendLinkDto): Promise<SendResponseDto> {
    const result = await this.sendLink(dto);
    if (!result) throw new Error('Send link failed');
    return result;
  }

  public async sendLocation(dto: SendLocationDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/location',
      this.mapper.toSendLocationRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendLocationOrFail(dto: SendLocationDto): Promise<SendResponseDto> {
    const result = await this.sendLocation(dto);
    if (!result) throw new Error('Send location failed');
    return result;
  }

  public async sendPoll(dto: SendPollDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post('/send/poll', this.mapper.toSendPollRequest(dto));
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendPollOrFail(dto: SendPollDto): Promise<SendResponseDto> {
    const result = await this.sendPoll(dto);
    if (!result) throw new Error('Send poll failed');
    return result;
  }

  public async sendPresence(dto: SendPresenceDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/presence',
      this.mapper.toSendPresenceRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendPresenceOrFail(dto: SendPresenceDto): Promise<SendResponseDto> {
    const result = await this.sendPresence(dto);
    if (!result) throw new Error('Send presence failed');
    return result;
  }

  public async sendChatPresence(dto: SendChatPresenceDto): Promise<SendResponseDto | undefined> {
    const response = await this.axios.post(
      '/send/chat-presence',
      this.mapper.toSendChatPresenceRequest(dto),
    );
    return response.data !== undefined ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  public async sendChatPresenceOrFail(dto: SendChatPresenceDto): Promise<SendResponseDto> {
    const result = await this.sendChatPresence(dto);
    if (!result) throw new Error('Send chat presence failed');
    return result;
  }
}
