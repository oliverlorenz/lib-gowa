import { beforeEach, describe, expect, it } from 'vitest';
import { SendMapper } from './send.mapper.js';
import {
  mockSendMessageDto,
  mockSendMessageRequest,
  mockSendResponse,
  mockSendResponseDto,
  mockSendImageByBlobDto,
  mockSendImageByUrlDto,
  mockSendAudioByBlobDto,
  mockSendAudioByUrlDto,
  mockSendFileByBlobDto,
  mockSendStickerByBlobDto,
  mockSendStickerByUrlDto,
  mockSendVideoByBlobDto,
  mockSendVideoByUrlDto,
  mockSendContactDto,
  mockSendLinkDto,
  mockSendLocationDto,
  mockSendPollDto,
  mockSendPresenceDto,
  mockSendChatPresenceDto,
} from './send.mocks.js';

describe('SendMapper', () => {
  let mapper: SendMapper;

  beforeEach(() => {
    mapper = new SendMapper();
  });

  it('maps SendMessageDto to SendMessageRequest', () => {
    expect(mapper.toSendMessageRequest(mockSendMessageDto)).toEqual(mockSendMessageRequest);
  });

  it('maps SendResponse to SendResponseDto', () => {
    expect(mapper.toSendResponseDto(mockSendResponse)).toEqual(mockSendResponseDto);
  });

  it('maps SendImageByBlobDto to FormData', () => {
    const formData = mapper.toSendImageByBlobRequest(mockSendImageByBlobDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('image')).toBeInstanceOf(Blob);
  });

  it('maps SendImageByUrlDto to FormData', () => {
    const formData = mapper.toSendImageByUrlRequest(mockSendImageByUrlDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('image_url')).toBe('https://example.com/image.jpg');
  });

  it('maps SendAudioByBlobDto to FormData', () => {
    const formData = mapper.toSendAudioByBlobRequest(mockSendAudioByBlobDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('audio')).toBeInstanceOf(Blob);
  });

  it('maps SendAudioByUrlDto to FormData', () => {
    const formData = mapper.toSendAudioByUrlRequest(mockSendAudioByUrlDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('audio_url')).toBe('https://example.com/audio.mp3');
  });

  it('maps SendFileByBlobDto to FormData', () => {
    const formData = mapper.toSendFileByBlobRequest(mockSendFileByBlobDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('file')).toBeInstanceOf(Blob);
  });

  it('maps SendStickerByBlobDto to FormData', () => {
    const formData = mapper.toSendStickerByBlobRequest(mockSendStickerByBlobDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('sticker')).toBeInstanceOf(Blob);
  });

  it('maps SendStickerByUrlDto to FormData', () => {
    const formData = mapper.toSendStickerByUrlRequest(mockSendStickerByUrlDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('sticker_url')).toBe('https://example.com/sticker.webp');
  });

  it('maps SendVideoByBlobDto to FormData', () => {
    const formData = mapper.toSendVideoByBlobRequest(mockSendVideoByBlobDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('video')).toBeInstanceOf(Blob);
  });

  it('maps SendVideoByUrlDto to FormData', () => {
    const formData = mapper.toSendVideoByUrlRequest(mockSendVideoByUrlDto);
    expect(formData.get('phone')).toBe('1234567890');
    expect(formData.get('video_url')).toBe('https://example.com/video.mp4');
  });

  it('includes gif_playback in video FormData when set', () => {
    const dto = { ...mockSendVideoByBlobDto, gifPlayback: true };
    const formData = mapper.toSendVideoByBlobRequest(dto);
    expect(formData.get('gif_playback')).toBe('true');
  });

  it('maps SendContactDto to SendContactRequest', () => {
    const req = mapper.toSendContactRequest(mockSendContactDto);
    expect(req.phone).toBe('1234567890');
    expect(req.contact_name).toBe('John Doe');
    expect(req.contact_phone).toBe('0987654321');
  });

  it('maps SendLinkDto to SendLinkRequest', () => {
    const req = mapper.toSendLinkRequest(mockSendLinkDto);
    expect(req.phone).toBe('1234567890');
    expect(req.link).toBe('https://example.com');
    expect(req.caption).toBe('Link caption');
  });

  it('maps SendLocationDto to SendLocationRequest', () => {
    const req = mapper.toSendLocationRequest(mockSendLocationDto);
    expect(req.phone).toBe('1234567890');
    expect(req.latitude).toBe('52.5200');
    expect(req.longitude).toBe('13.4050');
  });

  it('maps SendPollDto to SendPollRequest', () => {
    const req = mapper.toSendPollRequest(mockSendPollDto);
    expect(req.phone).toBe('1234567890');
    expect(req.question).toBe('Favorite color?');
    expect(req.options).toEqual(['Red', 'Blue', 'Green']);
    expect(req.max_answer).toBe(1);
  });

  it('maps SendPresenceDto to SendPresenceRequest', () => {
    const req = mapper.toSendPresenceRequest(mockSendPresenceDto);
    expect(req.type).toBe('available');
    expect(req.is_forwarded).toBe(false);
  });

  it('maps SendChatPresenceDto to SendChatPresenceRequest', () => {
    const req = mapper.toSendChatPresenceRequest(mockSendChatPresenceDto);
    expect(req.phone).toBe('1234567890');
    expect(req.action).toBe('start');
  });
});
