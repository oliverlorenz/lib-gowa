import {
  type SendMessageDto,
  type SendMessageRequest,
  type SendImageByBlobDto,
  type SendImageByUrlDto,
  type SendAudioByBlobDto,
  type SendAudioByUrlDto,
  type SendFileByBlobDto,
  type SendStickerByBlobDto,
  type SendStickerByUrlDto,
  type SendVideoByBlobDto,
  type SendVideoByUrlDto,
  type SendContactDto,
  type SendLinkDto,
  type SendLocationDto,
  type SendPollDto,
  type SendPresenceDto,
  type SendChatPresenceDto,
  type SendResponse,
  type SendResponseDto,
} from './send.types.js';

export const mockSendMessageDto: SendMessageDto = {
  phone: '1234567890',
  message: 'Hello',
  replyMessageId: 'reply1',
  isForwarded: false,
  duration: 10,
};

export const mockSendMessageRequest: SendMessageRequest = {
  phone: '1234567890',
  message: 'Hello',
  reply_message_id: 'reply1',
  is_forwarded: false,
  duration: 10,
};

export const mockSendResponse: SendResponse = {
  code: '200',
  message: 'ok',
  results: {
    message_id: 'msg1',
    status: 'success',
  },
};

export const mockSendResponseDto: SendResponseDto = {
  code: '200',
  message: 'ok',
  results: {
    messageId: 'msg1',
    status: 'success',
  },
};

export const mockSendImageByBlobDto: SendImageByBlobDto = {
  phone: '1234567890',
  image: new Blob(['image-data']),
  caption: 'Image caption',
  viewOnce: false,
  compress: false,
  duration: 10,
  isForwarded: false,
};

export const mockSendImageByUrlDto: SendImageByUrlDto = {
  phone: '1234567890',
  imageUrl: 'https://example.com/image.jpg',
  caption: 'Image caption',
  viewOnce: false,
  compress: false,
  duration: 10,
  isForwarded: false,
};

export const mockSendAudioByBlobDto: SendAudioByBlobDto = {
  phone: '1234567890',
  audio: new Blob(['audio-data']),
  isForwarded: false,
  duration: 10,
};

export const mockSendAudioByUrlDto: SendAudioByUrlDto = {
  phone: '1234567890',
  audioUrl: 'https://example.com/audio.mp3',
  isForwarded: false,
  duration: 10,
};

export const mockSendFileByBlobDto: SendFileByBlobDto = {
  phone: '1234567890',
  file: new Blob(['file-data']),
  caption: 'File caption',
  isForwarded: false,
  duration: 10,
};

export const mockSendStickerByBlobDto: SendStickerByBlobDto = {
  phone: '1234567890',
  sticker: new Blob(['sticker-data']),
  isForwarded: false,
  duration: 10,
};

export const mockSendStickerByUrlDto: SendStickerByUrlDto = {
  phone: '1234567890',
  stickerUrl: 'https://example.com/sticker.webp',
  isForwarded: false,
  duration: 10,
};

export const mockSendVideoByBlobDto: SendVideoByBlobDto = {
  phone: '1234567890',
  video: new Blob(['video-data']),
  caption: 'Video caption',
  viewOnce: false,
  compress: false,
  duration: 10,
  isForwarded: false,
};

export const mockSendVideoByUrlDto: SendVideoByUrlDto = {
  phone: '1234567890',
  videoUrl: 'https://example.com/video.mp4',
  caption: 'Video caption',
  viewOnce: false,
  compress: false,
  duration: 10,
  isForwarded: false,
};

export const mockSendContactDto: SendContactDto = {
  phone: '1234567890',
  contactName: 'John Doe',
  contactPhone: '0987654321',
  isForwarded: false,
  duration: 10,
};

export const mockSendLinkDto: SendLinkDto = {
  phone: '1234567890',
  link: 'https://example.com',
  caption: 'Link caption',
  isForwarded: false,
  duration: 10,
};

export const mockSendLocationDto: SendLocationDto = {
  phone: '1234567890',
  latitude: '52.5200',
  longitude: '13.4050',
  isForwarded: false,
  duration: 10,
};

export const mockSendPollDto: SendPollDto = {
  phone: '1234567890',
  question: 'Favorite color?',
  options: ['Red', 'Blue', 'Green'],
  maxAnswer: 1,
  duration: 10,
};

export const mockSendPresenceDto: SendPresenceDto = {
  type: 'available',
  isForwarded: false,
};

export const mockSendChatPresenceDto: SendChatPresenceDto = {
  phone: '1234567890',
  action: 'start',
};
