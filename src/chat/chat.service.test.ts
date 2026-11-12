import { beforeEach, describe, expect, it, type Mocked } from 'vitest';
import { ChatService } from './chat.service.js';
import { ChatMapper } from './chat.mapper.js';
import {
  mockArchiveChatRequest,
  mockArchiveChatResponse,
  mockChatListResponse,
  mockChatMessagesResponse,
  mockLabelChatRequest,
  mockLabelChatResponse,
  mockPinChatRequest,
  mockPinChatResponse,
  mockSetDisappearingTimerRequest,
  mockSetDisappearingTimerResponse,
} from './chat.mocks.js';
import { mock } from 'vitest-mock-extended';
import { AxiosInstance } from 'axios';

describe('GowaChatService', () => {
  let axiosMock: Mocked<AxiosInstance>;
  let mapperMock: Mocked<ChatMapper>;
  let service: ChatService;

  beforeEach(() => {
    axiosMock = mock<AxiosInstance>();
    mapperMock = mock<ChatMapper>();
    service = new ChatService(axiosMock, mapperMock);
  });

  describe('listChats', () => {
    it('returns ChatListResponseDto', async () => {
      const apiResponse = { data: mockChatListResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          data: [
            {
              jid: 'jid1',
              name: 'Chat 1',
              lastMessageTime: '2025-10-14T00:00:00Z',
              ephemeralExpiration: 0,
              createdAt: '2025-10-14T00:00:00Z',
              updatedAt: '2025-10-14T00:00:00Z',
            },
          ],
          pagination: { limit: 10, offset: 0, total: 1 },
        },
      };
      axiosMock.get.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toChatListResponseDto.mockReturnValueOnce(dto);
      const result = await service.listChats();
      expect(result).toEqual(dto);
    });
    it('listChatsOrFail returns ChatListResponseDto', async () => {
      const apiResponse = { data: mockChatListResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          data: [
            {
              jid: 'jid1',
              name: 'Chat 1',
              lastMessageTime: '2025-10-14T00:00:00Z',
              ephemeralExpiration: 0,
              createdAt: '2025-10-14T00:00:00Z',
              updatedAt: '2025-10-14T00:00:00Z',
            },
          ],
          pagination: { limit: 10, offset: 0, total: 1 },
        },
      };
      axiosMock.get.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toChatListResponseDto.mockReturnValueOnce(dto);
      const result = await service.listChatsOrFail();
      expect(result).toEqual(dto);
    });
    it('listChatsOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as any);
      mapperMock.toChatListResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.listChatsOrFail()).rejects.toThrow('List chats failed');
    });
  });

  describe('getChatMessages', () => {
    it('returns ChatMessagesResponseDto', async () => {
      const apiResponse = { data: mockChatMessagesResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          data: [
            {
              id: 'msg1',
              chatJid: 'jid1',
              senderJid: 'sender1',
              content: 'Hello',
              timestamp: '2025-10-14T00:00:00Z',
              isFromMe: true,
              mediaType: null,
              filename: null,
              url: null,
              fileLength: null,
              createdAt: '2025-10-14T00:00:00Z',
              updatedAt: '2025-10-14T00:00:00Z',
            },
          ],
          pagination: { limit: 10, offset: 0, total: 1 },
          chatInfo: {
            jid: 'jid1',
            name: 'Chat 1',
            lastMessageTime: '2025-10-14T00:00:00Z',
            ephemeralExpiration: 0,
            createdAt: '2025-10-14T00:00:00Z',
            updatedAt: '2025-10-14T00:00:00Z',
          },
        },
      };
      axiosMock.get.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toChatMessagesResponseDto.mockReturnValueOnce(dto);
      const result = await service.getChatMessages('jid1');
      expect(result).toEqual(dto);
    });
    it('getChatMessagesOrFail returns ChatMessagesResponseDto', async () => {
      const apiResponse = { data: mockChatMessagesResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          data: [
            {
              id: 'msg1',
              chatJid: 'jid1',
              senderJid: 'sender1',
              content: 'Hello',
              timestamp: '2025-10-14T00:00:00Z',
              isFromMe: true,
              mediaType: null,
              filename: null,
              url: null,
              fileLength: null,
              createdAt: '2025-10-14T00:00:00Z',
              updatedAt: '2025-10-14T00:00:00Z',
            },
          ],
          pagination: { limit: 10, offset: 0, total: 1 },
          chatInfo: {
            jid: 'jid1',
            name: 'Chat 1',
            lastMessageTime: '2025-10-14T00:00:00Z',
            ephemeralExpiration: 0,
            createdAt: '2025-10-14T00:00:00Z',
            updatedAt: '2025-10-14T00:00:00Z',
          },
        },
      };
      axiosMock.get.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toChatMessagesResponseDto.mockReturnValueOnce(dto);
      const result = await service.getChatMessagesOrFail('jid1');
      expect(result).toEqual(dto);
    });
    it('getChatMessagesOrFail throws error if undefined', async () => {
      axiosMock.get.mockResolvedValueOnce({} as any);
      mapperMock.toChatMessagesResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.getChatMessagesOrFail('jid')).rejects.toThrow(
        'Get chat messages failed',
      );
    });
  });

  describe('labelChat', () => {
    it('returns LabelChatResponseDto', async () => {
      const payload = mockLabelChatRequest;
      const apiResponse = { data: mockLabelChatResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          status: 'success',
          message: 'labeled',
          chatJid: 'jid1',
          labelId: 'label1',
          labeled: true,
        },
      };
      axiosMock.post.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toLabelChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.labelChat('jid1', payload);
      expect(result).toEqual(dto);
    });
    it('labelChatOrFail returns LabelChatResponseDto', async () => {
      const payload = mockLabelChatRequest;
      const apiResponse = { data: mockLabelChatResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          status: 'success',
          message: 'labeled',
          chatJid: 'jid1',
          labelId: 'label1',
          labeled: true,
        },
      };
      axiosMock.post.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toLabelChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.labelChatOrFail('jid1', payload);
      expect(result).toEqual(dto);
    });
    it('labelChatOrFail throws error if undefined', async () => {
      axiosMock.post.mockResolvedValueOnce({} as any);
      mapperMock.toLabelChatResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.labelChatOrFail('jid1', mockLabelChatRequest)).rejects.toThrow(
        'Label chat failed',
      );
    });
  });

  describe('pinChat', () => {
    it('returns PinChatResponseDto', async () => {
      const payload = mockPinChatRequest;
      const apiResponse = { data: mockPinChatResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          status: 'success',
          message: 'pinned',
          chatJid: 'jid1',
          pinned: true,
        },
      };
      axiosMock.post.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toPinChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.pinChat('jid1', payload);
      expect(result).toEqual(dto);
    });
    it('pinChatOrFail returns PinChatResponseDto', async () => {
      const payload = mockPinChatRequest;
      const apiResponse = { data: mockPinChatResponse };
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          status: 'success',
          message: 'pinned',
          chatJid: 'jid1',
          pinned: true,
        },
      };
      axiosMock.post.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toPinChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.pinChatOrFail('jid1', payload);
      expect(result).toEqual(dto);
    });
    it('pinChatOrFail throws error if undefined', async () => {
      axiosMock.post.mockResolvedValueOnce({} as any);
      mapperMock.toPinChatResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.pinChatOrFail('jid1', mockPinChatRequest)).rejects.toThrow(
        'Pin chat failed',
      );
    });
  });

  describe('archiveChat', () => {
    it('returns ArchiveChatResponseDto', async () => {
      const dto = {
        code: '200',
        message: 'ok',
        results: { status: 'success', message: 'archived', chatJid: 'jid1', archived: true },
      };
      axiosMock.post.mockResolvedValueOnce({ data: mockArchiveChatResponse } as any);
      mapperMock.toArchiveChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.archiveChat('jid1', mockArchiveChatRequest);
      expect(result).toEqual(dto);
    });
    it('archiveChatOrFail returns ArchiveChatResponseDto', async () => {
      const dto = {
        code: '200',
        message: 'ok',
        results: { status: 'success', message: 'archived', chatJid: 'jid1', archived: true },
      };
      axiosMock.post.mockResolvedValueOnce({ data: mockArchiveChatResponse } as any);
      mapperMock.toArchiveChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.archiveChatOrFail('jid1', mockArchiveChatRequest);
      expect(result).toEqual(dto);
    });
    it('archiveChatOrFail throws error if undefined', async () => {
      axiosMock.post.mockResolvedValueOnce({} as any);
      mapperMock.toArchiveChatResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.archiveChatOrFail('jid1', mockArchiveChatRequest)).rejects.toThrow(
        'Archive chat failed',
      );
    });
  });

  describe('setDisappearingTimer', () => {
    it('returns SetDisappearingTimerResponseDto', async () => {
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          status: 'success',
          message: 'Disappearing messages set to 86400 seconds',
          chatJid: 'jid1',
          timerSeconds: 86400,
        },
      };
      axiosMock.post.mockResolvedValueOnce({ data: mockSetDisappearingTimerResponse } as any);
      mapperMock.toSetDisappearingTimerResponseDto.mockReturnValueOnce(dto);
      const result = await service.setDisappearingTimer('jid1', mockSetDisappearingTimerRequest);
      expect(result).toEqual(dto);
    });
    it('setDisappearingTimerOrFail returns SetDisappearingTimerResponseDto', async () => {
      const dto = {
        code: '200',
        message: 'ok',
        results: {
          status: 'success',
          message: 'Disappearing messages set to 86400 seconds',
          chatJid: 'jid1',
          timerSeconds: 86400,
        },
      };
      axiosMock.post.mockResolvedValueOnce({ data: mockSetDisappearingTimerResponse } as any);
      mapperMock.toSetDisappearingTimerResponseDto.mockReturnValueOnce(dto);
      const result = await service.setDisappearingTimerOrFail(
        'jid1',
        mockSetDisappearingTimerRequest,
      );
      expect(result).toEqual(dto);
    });
    it('setDisappearingTimerOrFail throws error if undefined', async () => {
      axiosMock.post.mockResolvedValueOnce({} as any);
      mapperMock.toSetDisappearingTimerResponseDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.setDisappearingTimerOrFail('jid1', mockSetDisappearingTimerRequest),
      ).rejects.toThrow('Set disappearing timer failed');
    });
  });

  describe('create', () => {
    it('creates an ChatService instance with provided AxiosInstance', () => {
      const axiosInstance = mock<AxiosInstance>();
      const serviceInstance = ChatService.create(axiosInstance);
      expect(serviceInstance).toBeInstanceOf(ChatService);
    });
  });
});
