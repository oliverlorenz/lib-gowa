import { type CamelCasedPropertiesDeep } from 'type-fest';

///////////////////////////////////////////////////////////////////////////////
// Chat Types
///////////////////////////////////////////////////////////////////////////////

export type Chat = {
  jid: string;
  name: string;
  last_message_time: string;
  ephemeral_expiration: number;
  created_at: string;
  updated_at: string;
};

export type ChatMessage = {
  id: string;
  chat_jid: string;
  sender_jid: string;
  content: string;
  timestamp: string;
  is_from_me: boolean;
  media_type?: string | null;
  filename?: string | null;
  url?: string | null;
  file_length?: number | null;
  created_at: string;
  updated_at: string;
};

export type ChatListResponse = {
  code: string;
  message: string;
  results: {
    data: Chat[];
    pagination: {
      limit: number;
      offset: number;
      total: number;
    };
  };
};

export type ChatMessagesResponse = {
  code: string;
  message: string;
  results: {
    data: ChatMessage[];
    pagination: {
      limit: number;
      offset: number;
      total: number;
    };
    chat_info: Chat;
  };
};

export type LabelChatRequest = {
  label_id: string;
  label_name: string;
  labeled: boolean;
};

export type LabelChatResponse = {
  code: string;
  message: string;
  results: {
    status: string;
    message: string;
    chat_jid: string;
    label_id: string;
    labeled: boolean;
  };
};

export type PinChatRequest = {
  pinned: boolean;
};

export type PinChatResponse = {
  code: string;
  message: string;
  results: {
    status: string;
    message: string;
    chat_jid: string;
    pinned: boolean;
  };
};

export type ArchiveChatRequest = {
  archived: boolean;
};

export type ArchiveChatResponse = {
  code: string;
  message: string;
  results: {
    status: string;
    message: string;
    chat_jid: string;
    archived: boolean;
  };
};

export type SetDisappearingTimerRequest = {
  timer_seconds: number;
};

export type SetDisappearingTimerResponse = {
  code: string;
  message: string;
  results: {
    status: string;
    message: string;
    chat_jid: string;
    timer_seconds: number;
  };
};

export type ChatListResponseDto = CamelCasedPropertiesDeep<ChatListResponse>;
export type ChatMessagesResponseDto = CamelCasedPropertiesDeep<ChatMessagesResponse>;
export type LabelChatResponseDto = CamelCasedPropertiesDeep<LabelChatResponse>;
export type PinChatResponseDto = CamelCasedPropertiesDeep<PinChatResponse>;
export type ArchiveChatResponseDto = CamelCasedPropertiesDeep<ArchiveChatResponse>;
export type SetDisappearingTimerResponseDto =
  CamelCasedPropertiesDeep<SetDisappearingTimerResponse>;
