import {
  SendAudioBaseDto,
  SendAudioByBlobDto,
  SendAudioByUrlDto,
  SendChatPresenceDto,
  SendChatPresenceRequest,
  SendContactDto,
  SendContactRequest,
  SendFileByBlobDto,
  SendImageBaseDto,
  SendImageByBlobDto,
  SendImageByUrlDto,
  SendLinkDto,
  SendLinkRequest,
  SendLocationDto,
  SendLocationRequest,
  SendMessageDto,
  SendMessageRequest,
  SendPollDto,
  SendPollRequest,
  SendPresenceDto,
  SendPresenceRequest,
  SendResponse,
  SendResponseDto,
  SendStickerByBlobDto,
  SendStickerByUrlDto,
  SendVideoBaseDto,
  SendVideoByBlobDto,
  SendVideoByUrlDto,
} from './send.types';

export class SendMapper {
  /////////////////////////////////////////////////////////////////////////////
  // Send Message
  /////////////////////////////////////////////////////////////////////////////

  public toSendMessageRequest(dto: SendMessageDto): SendMessageRequest {
    return {
      phone: dto.phone,
      message: dto.message,
      reply_message_id: dto.replyMessageId,
      is_forwarded: dto.isForwarded,
      duration: dto.duration,
      mentions: dto.mentions,
    };
  }

  public toSendResponseDto(response: SendResponse): SendResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        messageId: response.results.message_id,
        status: response.results.status,
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Image
  /////////////////////////////////////////////////////////////////////////////

  private toSendImageBaseRequest(dto: SendImageBaseDto): FormData {
    const formData = new FormData();
    formData.append('phone', dto.phone);
    if (dto.caption) {
      formData.append('caption', dto.caption);
    }
    formData.append('view_once', String(dto.viewOnce));
    formData.append('compress', String(dto.compress));
    if (dto.duration) {
      formData.append('duration', String(dto.duration));
    }
    formData.append('is_forwarded', String(dto.isForwarded));
    return formData;
  }

  public toSendImageByBlobRequest(dto: SendImageByBlobDto): FormData {
    const formData = this.toSendImageBaseRequest(dto);
    formData.append('image', dto.image);
    return formData;
  }

  public toSendImageByUrlRequest(dto: SendImageByUrlDto): FormData {
    const formData = this.toSendImageBaseRequest(dto);
    formData.append('image_url', dto.imageUrl);
    return formData;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Audio
  /////////////////////////////////////////////////////////////////////////////

  private toSendAudioBaseRequest(dto: SendAudioBaseDto): FormData {
    const formData = new FormData();
    formData.append('phone', dto.phone);
    formData.append('is_forwarded', String(dto.isForwarded));
    if (dto.duration) {
      formData.append('duration', String(dto.duration));
    }
    return formData;
  }

  public toSendAudioByBlobRequest(dto: SendAudioByBlobDto): FormData {
    const formData = this.toSendAudioBaseRequest(dto);
    formData.append('audio', dto.audio);
    return formData;
  }

  public toSendAudioByUrlRequest(dto: SendAudioByUrlDto): FormData {
    const formData = this.toSendAudioBaseRequest(dto);
    formData.append('audio_url', dto.audioUrl);
    return formData;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send File
  /////////////////////////////////////////////////////////////////////////////

  public toSendFileByBlobRequest(dto: SendFileByBlobDto): FormData {
    const formData = new FormData();
    formData.append('phone', dto.phone);
    formData.append('file', dto.file);
    if (dto.caption) formData.append('caption', dto.caption);
    if (dto.isForwarded !== undefined) formData.append('is_forwarded', String(dto.isForwarded));
    if (dto.duration !== undefined) formData.append('duration', String(dto.duration));
    return formData;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Sticker
  /////////////////////////////////////////////////////////////////////////////

  public toSendStickerByBlobRequest(dto: SendStickerByBlobDto): FormData {
    const formData = new FormData();
    formData.append('phone', dto.phone);
    formData.append('sticker', dto.sticker);
    if (dto.isForwarded !== undefined) formData.append('is_forwarded', String(dto.isForwarded));
    if (dto.duration !== undefined) formData.append('duration', String(dto.duration));
    return formData;
  }

  public toSendStickerByUrlRequest(dto: SendStickerByUrlDto): FormData {
    const formData = new FormData();
    formData.append('phone', dto.phone);
    formData.append('sticker_url', dto.stickerUrl);
    if (dto.isForwarded !== undefined) formData.append('is_forwarded', String(dto.isForwarded));
    if (dto.duration !== undefined) formData.append('duration', String(dto.duration));
    return formData;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Video
  /////////////////////////////////////////////////////////////////////////////

  private toSendVideoBaseRequest(dto: SendVideoBaseDto): FormData {
    const formData = new FormData();
    formData.append('phone', dto.phone);
    if (dto.caption) {
      formData.append('caption', dto.caption);
    }
    formData.append('view_once', String(dto.viewOnce));
    formData.append('compress', String(dto.compress));
    if (dto.duration) {
      formData.append('duration', String(dto.duration));
    }
    formData.append('is_forwarded', String(dto.isForwarded));
    if (dto.gifPlayback !== undefined) {
      formData.append('gif_playback', String(dto.gifPlayback));
    }
    return formData;
  }

  public toSendVideoByBlobRequest(dto: SendVideoByBlobDto): FormData {
    const formData = this.toSendVideoBaseRequest(dto);
    formData.append('video', dto.video);
    return formData;
  }

  public toSendVideoByUrlRequest(dto: SendVideoByUrlDto): FormData {
    const formData = this.toSendVideoBaseRequest(dto);
    formData.append('video_url', dto.videoUrl);
    return formData;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Contact
  /////////////////////////////////////////////////////////////////////////////

  public toSendContactRequest(dto: SendContactDto): SendContactRequest {
    return {
      phone: dto.phone,
      contact_name: dto.contactName,
      contact_phone: dto.contactPhone,
      is_forwarded: dto.isForwarded,
      duration: dto.duration,
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Link
  /////////////////////////////////////////////////////////////////////////////

  public toSendLinkRequest(dto: SendLinkDto): SendLinkRequest {
    return {
      phone: dto.phone,
      link: dto.link,
      caption: dto.caption,
      is_forwarded: dto.isForwarded,
      duration: dto.duration,
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Location
  /////////////////////////////////////////////////////////////////////////////

  public toSendLocationRequest(dto: SendLocationDto): SendLocationRequest {
    return {
      phone: dto.phone,
      latitude: dto.latitude,
      longitude: dto.longitude,
      is_forwarded: dto.isForwarded,
      duration: dto.duration,
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Poll
  /////////////////////////////////////////////////////////////////////////////

  public toSendPollRequest(dto: SendPollDto): SendPollRequest {
    return {
      phone: dto.phone,
      question: dto.question,
      options: dto.options,
      max_answer: dto.maxAnswer,
      duration: dto.duration,
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Send Presence
  /////////////////////////////////////////////////////////////////////////////

  public toSendPresenceRequest(dto: SendPresenceDto): SendPresenceRequest {
    return {
      type: dto.type,
      is_forwarded: dto.isForwarded,
    };
  }

  // Send Chat Presence
  public toSendChatPresenceRequest(dto: SendChatPresenceDto): SendChatPresenceRequest {
    return {
      phone: dto.phone,
      action: dto.action,
    };
  }
}
