import {
  type ArchiveChatRequest,
  type ArchiveChatResponse,
  type ChatListResponse,
  type ChatMessagesResponse,
  type LabelChatRequest,
  type LabelChatResponse,
  type PinChatRequest,
  type PinChatResponse,
  type SetDisappearingTimerRequest,
  type SetDisappearingTimerResponse,
} from './chat.types.js';

export const mockChatListResponse: ChatListResponse = {
  code: '200',
  message: 'ok',
  results: {
    data: [
      {
        jid: 'jid1',
        name: 'Chat 1',
        last_message_time: '2025-10-14T00:00:00Z',
        ephemeral_expiration: 0,
        created_at: '2025-10-14T00:00:00Z',
        updated_at: '2025-10-14T00:00:00Z',
      },
    ],
    pagination: { limit: 10, offset: 0, total: 1 },
  },
};

export const mockChatMessagesResponse: ChatMessagesResponse = {
  code: '200',
  message: 'ok',
  results: {
    data: [
      {
        id: 'msg1',
        chat_jid: 'jid1',
        sender_jid: 'sender1',
        content: 'Hello',
        timestamp: '2025-10-14T00:00:00Z',
        is_from_me: true,
        media_type: null,
        filename: null,
        url: null,
        file_length: null,
        created_at: '2025-10-14T00:00:00Z',
        updated_at: '2025-10-14T00:00:00Z',
      },
    ],
    pagination: { limit: 10, offset: 0, total: 1 },
    chat_info: {
      jid: 'jid1',
      name: 'Chat 1',
      last_message_time: '2025-10-14T00:00:00Z',
      ephemeral_expiration: 0,
      created_at: '2025-10-14T00:00:00Z',
      updated_at: '2025-10-14T00:00:00Z',
    },
  },
};

export const mockLabelChatRequest: LabelChatRequest = {
  label_id: 'label1',
  label_name: 'Label',
  labeled: true,
};

export const mockLabelChatResponse: LabelChatResponse = {
  code: '200',
  message: 'ok',
  results: {
    status: 'success',
    message: 'labeled',
    chat_jid: 'jid1',
    label_id: 'label1',
    labeled: true,
  },
};

export const mockPinChatRequest: PinChatRequest = {
  pinned: true,
};

export const mockPinChatResponse: PinChatResponse = {
  code: '200',
  message: 'ok',
  results: {
    status: 'success',
    message: 'pinned',
    chat_jid: 'jid1',
    pinned: true,
  },
};

export const mockArchiveChatRequest: ArchiveChatRequest = {
  archived: true,
};

export const mockArchiveChatResponse: ArchiveChatResponse = {
  code: '200',
  message: 'ok',
  results: {
    status: 'success',
    message: 'archived',
    chat_jid: 'jid1',
    archived: true,
  },
};

export const mockSetDisappearingTimerRequest: SetDisappearingTimerRequest = {
  timer_seconds: 86400,
};

export const mockSetDisappearingTimerResponse: SetDisappearingTimerResponse = {
  code: '200',
  message: 'ok',
  results: {
    status: 'success',
    message: 'Disappearing messages set to 86400 seconds',
    chat_jid: 'jid1',
    timer_seconds: 86400,
  },
};
