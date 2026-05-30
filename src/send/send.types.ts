import { type CamelCasedPropertiesDeep } from 'type-fest';

///////////////////////////////////////////////////////////////////////////////
// Send Request
///////////////////////////////////////////////////////////////////////////////

export type SendRequest = {
  phone: string;
  is_forwarded: boolean;
};

export type SendRequestWithCaption = SendRequest & {
  caption?: string;
};

export type SendMessageRequest = SendRequest & {
  message: string;
  reply_message_id?: string;
  duration?: number;
  mentions?: string[];
};

///////////////////////////////////////////////////////////////////////////////
// Send Message
///////////////////////////////////////////////////////////////////////////////

export type SendMessageDto = CamelCasedPropertiesDeep<SendMessageRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Image
///////////////////////////////////////////////////////////////////////////////

export type SendImageBaseRequest = SendRequestWithCaption & {
  view_once: boolean;
  compress: boolean;
  duration?: number;
};

export type SendImageBaseDto = CamelCasedPropertiesDeep<SendImageBaseRequest>;

export type SendImageByBlobRequest = SendImageBaseRequest & {
  image: Blob;
};

export type SendImageByBlobDto = CamelCasedPropertiesDeep<SendImageByBlobRequest>;

export type SendImageByUrlRequest = SendImageBaseRequest & {
  image_url: string;
};

export type SendImageByUrlDto = CamelCasedPropertiesDeep<SendImageByUrlRequest>;

export type SendImageRequest = SendRequestWithCaption & {
  view_once?: boolean;
  image: Blob;
  image_url?: string;
  compress?: boolean;
  duration?: number;
  is_forwarded?: boolean;
};

export type SendImageDto = CamelCasedPropertiesDeep<SendImageRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Audio
///////////////////////////////////////////////////////////////////////////////

export type SendAudioBaseRequest = SendRequest & {
  is_forwarded?: boolean;
  duration?: number;
};

export type SendAudioBaseDto = CamelCasedPropertiesDeep<SendAudioBaseRequest>;

export type SendAudioByBlobRequest = SendRequest & {
  audio: Blob;
  is_forwarded?: boolean;
  duration?: number;
};

export type SendAudioByBlobDto = CamelCasedPropertiesDeep<SendAudioByBlobRequest>;

export type SendAudioByUrlRequest = SendRequest & {
  audio_url: string;
  is_forwarded?: boolean;
  duration?: number;
};

export type SendAudioByUrlDto = CamelCasedPropertiesDeep<SendAudioByUrlRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send File
///////////////////////////////////////////////////////////////////////////////

export type SendFileByBlobRequest = SendRequestWithCaption & {
  file: Blob;
  is_forwarded?: boolean;
  duration?: number;
};

export type SendFileByBlobDto = CamelCasedPropertiesDeep<SendFileByBlobRequest>;

type SendStickerBaseRequest = {
  phone: string;
  duration?: number;
  is_forwarded?: boolean;
};

export type SendStickerByBlobRequest = SendStickerBaseRequest & {
  sticker: Blob;
};

export type SendStickerByBlobDto = CamelCasedPropertiesDeep<SendStickerByBlobRequest>;

export type SendStickerByUrlRequest = SendStickerBaseRequest & {
  sticker_url: string;
};

export type SendStickerByUrlDto = CamelCasedPropertiesDeep<SendStickerByUrlRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Video
///////////////////////////////////////////////////////////////////////////////

export type SendVideoBaseRequest = SendRequestWithCaption & {
  view_once?: boolean;
  compress?: boolean;
  duration?: number;
  is_forwarded?: boolean;
  gif_playback?: boolean;
};

export type SendVideoBaseDto = CamelCasedPropertiesDeep<SendVideoBaseRequest>;

export type SendVideoByBlobRequest = SendVideoBaseRequest & {
  video: Blob;
};

export type SendVideoByBlobDto = CamelCasedPropertiesDeep<SendVideoByBlobRequest>;

export type SendVideoByUrlRequest = SendVideoBaseRequest & {
  video_url: string;
};

export type SendVideoByUrlDto = CamelCasedPropertiesDeep<SendVideoByUrlRequest>;

/////////////////////////////////////////////////////////////////////////////////
// Send Contact
///////////////////////////////////////////////////////////////////////////////

export type SendContactRequest = {
  phone: string;
  contact_name: string;
  contact_phone: string;
  is_forwarded?: boolean;
  duration?: number;
};

export type SendContactDto = CamelCasedPropertiesDeep<SendContactRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Link
///////////////////////////////////////////////////////////////////////////////

export type SendLinkRequest = {
  phone: string;
  link: string;
  caption?: string;
  is_forwarded?: boolean;
  duration?: number;
};

export type SendLinkDto = CamelCasedPropertiesDeep<SendLinkRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Location
///////////////////////////////////////////////////////////////////////////////

export type SendLocationRequest = {
  phone: string;
  latitude: string;
  longitude: string;
  is_forwarded?: boolean;
  duration?: number;
};

export type SendLocationDto = CamelCasedPropertiesDeep<SendLocationRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Poll
///////////////////////////////////////////////////////////////////////////////

export type SendPollRequest = {
  phone: string;
  question: string;
  options: string[];
  max_answer: number;
  duration?: number;
};

export type SendPollDto = CamelCasedPropertiesDeep<SendPollRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Presence
///////////////////////////////////////////////////////////////////////////////

export type SendPresenceRequest = {
  type: 'available' | 'unavailable';
  is_forwarded?: boolean;
};

export type SendPresenceDto = CamelCasedPropertiesDeep<SendPresenceRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Chat Presence
///////////////////////////////////////////////////////////////////////////////

export type SendChatPresenceRequest = {
  phone: string;
  action: 'start' | 'stop';
};

export type SendChatPresenceDto = CamelCasedPropertiesDeep<SendChatPresenceRequest>;

///////////////////////////////////////////////////////////////////////////////
// Send Response
///////////////////////////////////////////////////////////////////////////////

export type SendResponse = {
  code: string;
  message: string;
  results: {
    message_id: string;
    status: string;
  };
};

export type SendResponseDto = CamelCasedPropertiesDeep<SendResponse>;
