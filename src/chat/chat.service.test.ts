import { ChatService } from './chat.service';
import { ChatApi } from './chat.api';
import { ChatMapper } from './chat.mapper';
import {
  mockChatListResponse,
  mockChatMessagesResponse,
  mockLabelChatRequest,
  mockLabelChatResponse,
  mockPinChatRequest,
  mockPinChatResponse,
} from './chat.mocks';
import { mock } from 'jest-mock-extended';
import { AxiosInstance } from 'axios';

describe('GowaChatService', () => {
  let gowaChatApiMock: jest.Mocked<ChatApi>;
  let mapperMock: jest.Mocked<ChatMapper>;
  let service: ChatService;

  beforeEach(() => {
    gowaChatApiMock = mock<ChatApi>();
    mapperMock = mock<ChatMapper>();
    service = new ChatService(gowaChatApiMock, mapperMock);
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
      gowaChatApiMock.listChats.mockResolvedValueOnce(apiResponse as any);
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
      gowaChatApiMock.listChats.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toChatListResponseDto.mockReturnValueOnce(dto);
      const result = await service.listChatsOrFail();
      expect(result).toEqual(dto);
    });
    it('listChatsOrFail throws error if undefined', async () => {
      gowaChatApiMock.listChats.mockResolvedValueOnce({} as any);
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
      gowaChatApiMock.getChatMessages.mockResolvedValueOnce(apiResponse as any);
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
      gowaChatApiMock.getChatMessages.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toChatMessagesResponseDto.mockReturnValueOnce(dto);
      const result = await service.getChatMessagesOrFail('jid1');
      expect(result).toEqual(dto);
    });
    it('getChatMessagesOrFail throws error if undefined', async () => {
      gowaChatApiMock.getChatMessages.mockResolvedValueOnce({} as any);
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
      gowaChatApiMock.labelChat.mockResolvedValueOnce(apiResponse as any);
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
      gowaChatApiMock.labelChat.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toLabelChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.labelChatOrFail('jid1', payload);
      expect(result).toEqual(dto);
    });
    it('labelChatOrFail throws error if undefined', async () => {
      // payload now imported from chat.mocks.ts
      gowaChatApiMock.labelChat.mockResolvedValueOnce({} as any);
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
      gowaChatApiMock.pinChat.mockResolvedValueOnce(apiResponse as any);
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
      gowaChatApiMock.pinChat.mockResolvedValueOnce(apiResponse as any);
      mapperMock.toPinChatResponseDto.mockReturnValueOnce(dto);
      const result = await service.pinChatOrFail('jid1', payload);
      expect(result).toEqual(dto);
    });
    it('pinChatOrFail throws error if undefined', async () => {
      // payload now imported from chat.mocks.ts
      gowaChatApiMock.pinChat.mockResolvedValueOnce({} as any);
      mapperMock.toPinChatResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.pinChatOrFail('jid1', mockPinChatRequest)).rejects.toThrow(
        'Pin chat failed',
      );
    });
  });

  describe('createInstance', () => {
    it('creates an ChatService instance with provided AxiosInstance', () => {
      const axiosMock = mock<AxiosInstance>();
      const serviceInstance = ChatService.createInstance(axiosMock);
      expect(serviceInstance).toBeInstanceOf(ChatService);
    });
  });
});
