import { beforeEach, describe, expect, it } from 'vitest';
import { ChatMapper } from './chat.mapper.js';
import {
  mockArchiveChatResponse,
  mockChatListResponse,
  mockChatMessagesResponse,
  mockLabelChatResponse,
  mockPinChatResponse,
  mockSetDisappearingTimerResponse,
} from './chat.mocks.js';

describe('ChatMapper', () => {
  let mapper: ChatMapper;

  beforeEach(() => {
    mapper = new ChatMapper();
  });

  it('maps ChatListResponse to ChatListResponseDto', () => {
    const dto = mapper.toChatListResponseDto(mockChatListResponse);
    expect(dto).toEqual({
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
    });
  });

  it('maps ChatMessagesResponse to ChatMessagesResponseDto', () => {
    const dto = mapper.toChatMessagesResponseDto(mockChatMessagesResponse);
    expect(dto).toEqual({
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
    });
  });

  it('maps LabelChatResponse to LabelChatResponseDto', () => {
    const dto = mapper.toLabelChatResponseDto(mockLabelChatResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        status: 'success',
        message: 'labeled',
        chatJid: 'jid1',
        labelId: 'label1',
        labeled: true,
      },
    });
  });

  it('maps PinChatResponse to PinChatResponseDto', () => {
    const dto = mapper.toPinChatResponseDto(mockPinChatResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        status: 'success',
        message: 'pinned',
        chatJid: 'jid1',
        pinned: true,
      },
    });
  });

  it('maps ArchiveChatResponse to ArchiveChatResponseDto', () => {
    const dto = mapper.toArchiveChatResponseDto(mockArchiveChatResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        status: 'success',
        message: 'archived',
        chatJid: 'jid1',
        archived: true,
      },
    });
  });

  it('maps SetDisappearingTimerResponse to SetDisappearingTimerResponseDto', () => {
    const dto = mapper.toSetDisappearingTimerResponseDto(mockSetDisappearingTimerResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        status: 'success',
        message: 'Disappearing messages set to 86400 seconds',
        chatJid: 'jid1',
        timerSeconds: 86400,
      },
    });
  });
});
