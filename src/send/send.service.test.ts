import { SendService } from './send.service';
import { SendApi } from './send.api';
import { SendMapper } from './send.mapper';
import { mock } from 'jest-mock-extended';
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
} from './send.mocks';
import { AxiosInstance } from 'axios';

describe('GowaSendService', () => {
  let apiMock: jest.Mocked<SendApi>;
  let mapperMock: jest.Mocked<SendMapper>;
  let service: SendService;

  beforeEach(() => {
    apiMock = mock<SendApi>();
    mapperMock = mock<SendMapper>();
    service = new SendService(apiMock, mapperMock);
  });

  // Send Message
  it('sendMessage returns SendResponseDto', async () => {
    apiMock.sendMessage.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendMessageRequest.mockReturnValueOnce(mockSendMessageRequest);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendMessage(mockSendMessageDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendMessageOrFail returns SendResponseDto', async () => {
    apiMock.sendMessage.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendMessageRequest.mockReturnValueOnce(mockSendMessageRequest);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendMessageOrFail(mockSendMessageDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendMessageOrFail throws error if undefined', async () => {
    apiMock.sendMessage.mockResolvedValueOnce({} as any);
    mapperMock.toSendMessageRequest.mockReturnValueOnce(mockSendMessageRequest);
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendMessageOrFail(mockSendMessageDto)).rejects.toThrow(
      'Send message failed',
    );
  });

  // Send Image By Blob
  it('sendImageByBlob returns SendResponseDto', async () => {
    apiMock.sendImage.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendImageByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendImageByBlob(mockSendImageByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendImageByBlobOrFail returns SendResponseDto', async () => {
    apiMock.sendImage.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendImageByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendImageByBlobOrFail(mockSendImageByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendImageByBlobOrFail throws error if undefined', async () => {
    apiMock.sendImage.mockResolvedValueOnce({} as any);
    mapperMock.toSendImageByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendImageByBlobOrFail(mockSendImageByBlobDto)).rejects.toThrow(
      'Send image by blob failed',
    );
  });

  // Send Image By Url
  it('sendImageByUrl returns SendResponseDto', async () => {
    apiMock.sendImage.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendImageByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendImageByUrl(mockSendImageByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendImageByUrlOrFail returns SendResponseDto', async () => {
    apiMock.sendImage.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendImageByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendImageByUrlOrFail(mockSendImageByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendImageByUrlOrFail throws error if undefined', async () => {
    apiMock.sendImage.mockResolvedValueOnce({} as any);
    mapperMock.toSendImageByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendImageByUrlOrFail(mockSendImageByUrlDto)).rejects.toThrow(
      'Send image by URL failed',
    );
  });

  // Send Audio By Blob
  it('sendAudioByBlob returns SendResponseDto', async () => {
    apiMock.sendAudio.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendAudioByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendAudioByBlob(mockSendAudioByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendAudioByBlobOrFail returns SendResponseDto', async () => {
    apiMock.sendAudio.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendAudioByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendAudioByBlobOrFail(mockSendAudioByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendAudioByBlobOrFail throws error if undefined', async () => {
    apiMock.sendAudio.mockResolvedValueOnce({} as any);
    mapperMock.toSendAudioByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendAudioByBlobOrFail(mockSendAudioByBlobDto)).rejects.toThrow(
      'Send audio by blob failed',
    );
  });

  // Send Audio By Url
  it('sendAudioByUrl returns SendResponseDto', async () => {
    apiMock.sendAudio.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendAudioByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendAudioByUrl(mockSendAudioByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendAudioByUrlOrFail returns SendResponseDto', async () => {
    apiMock.sendAudio.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendAudioByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendAudioByUrlOrFail(mockSendAudioByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendAudioByUrlOrFail throws error if undefined', async () => {
    apiMock.sendAudio.mockResolvedValueOnce({} as any);
    mapperMock.toSendAudioByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendAudioByUrlOrFail(mockSendAudioByUrlDto)).rejects.toThrow(
      'Send audio by URL failed',
    );
  });

  // Send File By Blob
  it('sendFileByBlob returns SendResponseDto', async () => {
    apiMock.sendFile.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendFileByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendFileByBlob(mockSendFileByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendFileByBlobOrFail returns SendResponseDto', async () => {
    apiMock.sendFile.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendFileByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendFileByBlobOrFail(mockSendFileByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendFileByBlobOrFail throws error if undefined', async () => {
    apiMock.sendFile.mockResolvedValueOnce({} as any);
    mapperMock.toSendFileByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendFileByBlobOrFail(mockSendFileByBlobDto)).rejects.toThrow(
      'Send file by blob failed',
    );
  });

  // Send Sticker By Blob
  it('sendStickerByBlob returns SendResponseDto', async () => {
    apiMock.sendSticker.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendStickerByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendStickerByBlob(mockSendStickerByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendStickerByBlobOrFail returns SendResponseDto', async () => {
    apiMock.sendSticker.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendStickerByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendStickerByBlobOrFail(mockSendStickerByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendStickerByBlobOrFail throws error if undefined', async () => {
    apiMock.sendSticker.mockResolvedValueOnce({} as any);
    mapperMock.toSendStickerByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendStickerByBlobOrFail(mockSendStickerByBlobDto)).rejects.toThrow(
      'Send sticker by blob failed',
    );
  });

  // Send Sticker By Url
  it('sendStickerByUrl returns SendResponseDto', async () => {
    apiMock.sendSticker.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendStickerByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendStickerByUrl(mockSendStickerByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendStickerByUrlOrFail returns SendResponseDto', async () => {
    apiMock.sendSticker.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendStickerByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendStickerByUrlOrFail(mockSendStickerByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendStickerByUrlOrFail throws error if undefined', async () => {
    apiMock.sendSticker.mockResolvedValueOnce({} as any);
    mapperMock.toSendStickerByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendStickerByUrlOrFail(mockSendStickerByUrlDto)).rejects.toThrow(
      'Send sticker by URL failed',
    );
  });

  // Send Video By Blob
  it('sendVideoByBlob returns SendResponseDto', async () => {
    apiMock.sendVideo.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendVideoByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendVideoByBlob(mockSendVideoByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendVideoByBlobOrFail returns SendResponseDto', async () => {
    apiMock.sendVideo.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendVideoByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendVideoByBlobOrFail(mockSendVideoByBlobDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendVideoByBlobOrFail throws error if undefined', async () => {
    apiMock.sendVideo.mockResolvedValueOnce({} as any);
    mapperMock.toSendVideoByBlobRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendVideoByBlobOrFail(mockSendVideoByBlobDto)).rejects.toThrow(
      'Send video by blob failed',
    );
  });

  // Send Video By Url
  it('sendVideoByUrl returns SendResponseDto', async () => {
    apiMock.sendVideo.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendVideoByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendVideoByUrl(mockSendVideoByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendVideoByUrlOrFail returns SendResponseDto', async () => {
    apiMock.sendVideo.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendVideoByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendVideoByUrlOrFail(mockSendVideoByUrlDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendVideoByUrlOrFail throws error if undefined', async () => {
    apiMock.sendVideo.mockResolvedValueOnce({} as any);
    mapperMock.toSendVideoByUrlRequest.mockReturnValueOnce(new FormData());
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendVideoByUrlOrFail(mockSendVideoByUrlDto)).rejects.toThrow(
      'Send video by URL failed',
    );
  });

  // Send Contact
  it('sendContact returns SendResponseDto', async () => {
    apiMock.sendContact.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendContactRequest.mockReturnValueOnce({
      phone: '1234567890',
      contact_name: 'John Doe',
      contact_phone: '0987654321',
      is_forwarded: false,
      duration: 10,
    });
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendContact(mockSendContactDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendContactOrFail returns SendResponseDto', async () => {
    apiMock.sendContact.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendContactRequest.mockReturnValueOnce({
      phone: '1234567890',
      contact_name: 'John Doe',
      contact_phone: '0987654321',
      is_forwarded: false,
      duration: 10,
    });
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendContactOrFail(mockSendContactDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendContactOrFail throws error if undefined', async () => {
    apiMock.sendContact.mockResolvedValueOnce({} as any);
    mapperMock.toSendContactRequest.mockReturnValueOnce({
      phone: '1234567890',
      contact_name: 'John Doe',
      contact_phone: '0987654321',
      is_forwarded: false,
      duration: 10,
    });
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendContactOrFail(mockSendContactDto)).rejects.toThrow(
      'Send contact failed',
    );
  });

  // Send Link
  it('sendLink returns SendResponseDto', async () => {
    apiMock.sendLink.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendLinkRequest.mockReturnValueOnce(mockSendLinkDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendLink(mockSendLinkDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendLinkOrFail returns SendResponseDto', async () => {
    apiMock.sendLink.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendLinkRequest.mockReturnValueOnce(mockSendLinkDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendLinkOrFail(mockSendLinkDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendLinkOrFail throws error if undefined', async () => {
    apiMock.sendLink.mockResolvedValueOnce({} as any);
    mapperMock.toSendLinkRequest.mockReturnValueOnce(mockSendLinkDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendLinkOrFail(mockSendLinkDto)).rejects.toThrow('Send link failed');
  });

  // Send Location
  it('sendLocation returns SendResponseDto', async () => {
    apiMock.sendLocation.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendLocationRequest.mockReturnValueOnce(mockSendLocationDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendLocation(mockSendLocationDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendLocationOrFail returns SendResponseDto', async () => {
    apiMock.sendLocation.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendLocationRequest.mockReturnValueOnce(mockSendLocationDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendLocationOrFail(mockSendLocationDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendLocationOrFail throws error if undefined', async () => {
    apiMock.sendLocation.mockResolvedValueOnce({} as any);
    mapperMock.toSendLocationRequest.mockReturnValueOnce(mockSendLocationDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendLocationOrFail(mockSendLocationDto)).rejects.toThrow(
      'Send location failed',
    );
  });

  // Send Poll
  it('sendPoll returns SendResponseDto', async () => {
    apiMock.sendPoll.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendPollRequest.mockReturnValueOnce({
      phone: '1234567890',
      question: 'Favorite color?',
      options: ['Red', 'Blue', 'Green'],
      max_answer: 1,
      duration: 10,
    });
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendPoll(mockSendPollDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendPollOrFail returns SendResponseDto', async () => {
    apiMock.sendPoll.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendPollRequest.mockReturnValueOnce({
      phone: '1234567890',
      question: 'Favorite color?',
      options: ['Red', 'Blue', 'Green'],
      max_answer: 1,
      duration: 10,
    });
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendPollOrFail(mockSendPollDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendPollOrFail throws error if undefined', async () => {
    apiMock.sendPoll.mockResolvedValueOnce({} as any);
    mapperMock.toSendPollRequest.mockReturnValueOnce({
      phone: '1234567890',
      question: 'Favorite color?',
      options: ['Red', 'Blue', 'Green'],
      max_answer: 1,
      duration: 10,
    });
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendPollOrFail(mockSendPollDto)).rejects.toThrow('Send poll failed');
  });

  // Send Presence
  it('sendPresence returns SendResponseDto', async () => {
    apiMock.sendPresence.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendPresenceRequest.mockReturnValueOnce(mockSendPresenceDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendPresence(mockSendPresenceDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendPresenceOrFail returns SendResponseDto', async () => {
    apiMock.sendPresence.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendPresenceRequest.mockReturnValueOnce(mockSendPresenceDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendPresenceOrFail(mockSendPresenceDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendPresenceOrFail throws error if undefined', async () => {
    apiMock.sendPresence.mockResolvedValueOnce({} as any);
    mapperMock.toSendPresenceRequest.mockReturnValueOnce(mockSendPresenceDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendPresenceOrFail(mockSendPresenceDto)).rejects.toThrow(
      'Send presence failed',
    );
  });

  // Send Chat Presence
  it('sendChatPresence returns SendResponseDto', async () => {
    apiMock.sendChatPresence.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendChatPresenceRequest.mockReturnValueOnce(mockSendChatPresenceDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendChatPresence(mockSendChatPresenceDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendChatPresenceOrFail returns SendResponseDto', async () => {
    apiMock.sendChatPresence.mockResolvedValueOnce({ data: mockSendResponse } as any);
    mapperMock.toSendChatPresenceRequest.mockReturnValueOnce(mockSendChatPresenceDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(mockSendResponseDto);
    const result = await service.sendChatPresenceOrFail(mockSendChatPresenceDto);
    expect(result).toEqual(mockSendResponseDto);
  });
  it('sendChatPresenceOrFail throws error if undefined', async () => {
    apiMock.sendChatPresence.mockResolvedValueOnce({} as any);
    mapperMock.toSendChatPresenceRequest.mockReturnValueOnce(mockSendChatPresenceDto);
    mapperMock.toSendResponseDto.mockReturnValueOnce(undefined as any);
    await expect(service.sendChatPresenceOrFail(mockSendChatPresenceDto)).rejects.toThrow(
      'Send chat presence failed',
    );
  });

  describe('createInstance', () => {
    it('creates an SendService instance with provided AxiosInstance', () => {
      const axiosMock = mock<AxiosInstance>();
      const serviceInstance = SendService.createInstance(axiosMock);
      expect(serviceInstance).toBeInstanceOf(SendService);
    });
  });
});
