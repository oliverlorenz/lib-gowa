import { type CamelCasedPropertiesDeep } from 'type-fest';

///////////////////////////////////////////////////////////////////////////////
// Message Request Types
///////////////////////////////////////////////////////////////////////////////

export type MessageRevokeRequest = {
  message_id: string;
  phone: string;
};
export type MessageDeleteRequest = {
  message_id: string;
  phone: string;
};
export type MessageReactRequest = {
  message_id: string;
  phone: string;
  emoji: string;
};
export type MessageUpdateRequest = {
  message_id: string;
  phone: string;
  message: string;
};
export type MessageReadRequest = {
  message_id: string;
  phone: string;
};
export type MessageStarRequest = {
  message_id: string;
  phone: string;
};
export type MessageUnstarRequest = {
  message_id: string;
  phone: string;
};

///////////////////////////////////////////////////////////////////////////////
// Message DTOs
///////////////////////////////////////////////////////////////////////////////

export type MessageRevokeDto = CamelCasedPropertiesDeep<MessageRevokeRequest>;
export type MessageDeleteDto = CamelCasedPropertiesDeep<MessageDeleteRequest>;
export type MessageReactDto = CamelCasedPropertiesDeep<MessageReactRequest>;
export type MessageUpdateDto = CamelCasedPropertiesDeep<MessageUpdateRequest>;
export type MessageReadDto = CamelCasedPropertiesDeep<MessageReadRequest>;
export type MessageStarDto = CamelCasedPropertiesDeep<MessageStarRequest>;
export type MessageUnstarDto = CamelCasedPropertiesDeep<MessageUnstarRequest>;

///////////////////////////////////////////////////////////////////////////////
// Message Response Types
///////////////////////////////////////////////////////////////////////////////

export type MessageResponse = {
  code: string;
  message: string;
  results: {
    message_id?: string;
    status?: string;
  };
};

export type MessageResponseDto = {
  code: string;
  message: string;
  results: {
    messageId?: string;
    status?: string;
  };
};

///////////////////////////////////////////////////////////////////////////////
// Message Download
///////////////////////////////////////////////////////////////////////////////

export type MessageDownloadResponse = {
  code: string;
  message: string;
  results: {
    status: string;
    mime_type: string;
    file_size: number;
    file_name: string;
    data: string;
  };
};

export type MessageDownloadResponseDto = CamelCasedPropertiesDeep<MessageDownloadResponse>;
