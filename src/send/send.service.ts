import { GowaSendApi } from './send.api';
import { SendMapper } from './send.mapper';
import { 
  SendAudioByBlobDto, 
  SendAudioByUrlDto, 
  SendChatPresenceDto, 
  SendContactDto, 
  SendFileByBlobDto, 
  SendImageByBlobDto, 
  SendImageByUrlDto, 
  SendImageDto, 
  SendLinkDto, 
  SendLocationDto, 
  SendMessageDto, 
  SendPollDto, 
  SendPresenceDto, 
  SendResponseDto, 
  SendStickerByBlobDto, 
  SendStickerByUrlDto, 
  SendVideoBaseDto, 
  SendVideoByBlobDto,
  SendVideoByUrlDto
} from './send.types';

export class GowaSendService {
  constructor(
    private readonly gowaSendApi: GowaSendApi,
    private readonly mapper: SendMapper,
  ) {}

  /////////////////////////////////////////////////////////////////////////////
  // Send Message
  /////////////////////////////////////////////////////////////////////////////

  async sendMessage(dto: SendMessageDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendMessage(this.mapper.toSendMessageRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendMessageOrFail(dto: SendMessageDto): Promise<SendResponseDto> {
    const result = await this.sendMessage(dto);
    if (!result) throw new Error('Send message failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Image
  /////////////////////////////////////////////////////////////////////////////

  async sendImageByBlob(dto: SendImageByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendImage(this.mapper.toSendImageByBlobRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendImageByBlobOrFail(dto: SendImageByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendImageByBlob(dto);
    if (!result) throw new Error('Send image by blob failed');
    return result;
  }

  async sendImageByUrl(dto: SendImageByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendImage(this.mapper.toSendImageByUrlRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendImageByUrlOrFail(dto: SendImageByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendImageByUrl(dto);
    if (!result) throw new Error('Send image by URL failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Audio
  /////////////////////////////////////////////////////////////////////////////

  async sendAudioByBlob(dto: SendAudioByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendAudio(this.mapper.toSendAudioByBlobRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendAudioByBlobOrFail(dto: SendAudioByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendAudioByBlob(dto);
    if (!result) throw new Error('Send audio by blob failed');
    return result;
  }

  async sendAudioByUrl(dto: SendAudioByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendAudio(this.mapper.toSendAudioByUrlRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendAudioByUrlOrFail(dto: SendAudioByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendAudioByUrl(dto);
    if (!result) throw new Error('Send audio by URL failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send File
  /////////////////////////////////////////////////////////////////////////////

  async sendFileByBlob(dto: SendFileByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendFile(this.mapper.toSendFileByBlobRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendFileByBlobOrFail(dto: SendFileByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendFileByBlob(dto);
    if (!result) throw new Error('Send file by blob failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Sticker
  /////////////////////////////////////////////////////////////////////////////

  async sendStickerByBlob(dto: SendStickerByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendSticker(this.mapper.toSendStickerByBlobRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendStickerByBlobOrFail(dto: SendStickerByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendStickerByBlob(dto);
    if (!result) throw new Error('Send sticker by blob failed');
    return result;
  }

  async sendStickerByUrl(dto: SendStickerByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendSticker(this.mapper.toSendStickerByUrlRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendStickerByUrlOrFail(dto: SendStickerByUrlDto): Promise<SendResponseDto> {
    const result = await this.sendStickerByUrl(dto);
    if (!result) throw new Error('Send sticker by URL failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Video
  /////////////////////////////////////////////////////////////////////////////

  async sendVideoByBlob(dto: SendVideoByBlobDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendVideo(this.mapper.toSendVideoByBlobRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendVideoByBlobOrFail(dto: SendVideoByBlobDto): Promise<SendResponseDto> {
    const result = await this.sendVideoByBlob(dto);
    if (!result) throw new Error('Send video by blob failed');
    return result;
  }

  async sendVideoByUrl(dto: SendVideoByUrlDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendVideo(this.mapper.toSendVideoByUrlRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendVideoByUrlOrFail(dto: any): Promise<SendResponseDto> {
    const result = await this.sendVideoByUrl(dto);
    if (!result) throw new Error('Send video by URL failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Contact
  /////////////////////////////////////////////////////////////////////////////

  async sendContact(dto: SendContactDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendContact(this.mapper.toSendContactRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendContactOrFail(dto: SendContactDto): Promise<SendResponseDto> {
    const result = await this.sendContact(dto);
    if (!result) throw new Error('Send contact failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Link
  /////////////////////////////////////////////////////////////////////////////

  async sendLink(dto: SendLinkDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendLink(this.mapper.toSendLinkRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendLinkOrFail(dto: SendLinkDto): Promise<SendResponseDto> {
    const result = await this.sendLink(dto);
    if (!result) throw new Error('Send link failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Location
  /////////////////////////////////////////////////////////////////////////////

  async sendLocation(dto: SendLocationDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendLocation(this.mapper.toSendLocationRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendLocationOrFail(dto: SendLocationDto): Promise<SendResponseDto> {
    const result = await this.sendLocation(dto);
    if (!result) throw new Error('Send location failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Poll
  /////////////////////////////////////////////////////////////////////////////

  async sendPoll(dto: SendPollDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendPoll(this.mapper.toSendPollRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendPollOrFail(dto: SendPollDto): Promise<SendResponseDto> {
    const result = await this.sendPoll(dto);
    if (!result) throw new Error('Send poll failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Presence
  /////////////////////////////////////////////////////////////////////////////

  async sendPresence(dto: SendPresenceDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendPresence(this.mapper.toSendPresenceRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendPresenceOrFail(dto: SendPresenceDto): Promise<SendResponseDto> {
    const result = await this.sendPresence(dto);
    if (!result) throw new Error('Send presence failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Chat Presence
  /////////////////////////////////////////////////////////////////////////////

  async sendChatPresence(dto: SendChatPresenceDto): Promise<SendResponseDto | undefined> {
    const response = await this.gowaSendApi.sendChatPresence(this.mapper.toSendChatPresenceRequest(dto));
    return response.data ? this.mapper.toSendResponseDto(response.data) : undefined;
  }

  async sendChatPresenceOrFail(dto: SendChatPresenceDto): Promise<SendResponseDto> {
    const result = await this.sendChatPresence(dto);
    if (!result) throw new Error('Send chat presence failed');
    return result;
  }
}
