import {
  type MessageDownloadResponse,
  type MessageRevokeRequest,
  type MessageDeleteRequest,
  type MessageReactRequest,
  type MessageUpdateRequest,
  type MessageReadRequest,
  type MessageStarRequest,
  type MessageUnstarRequest,
  type MessageResponse,
} from './message.types.js';

export const mockMessageRevokeRequest: MessageRevokeRequest = {
  message_id: 'msg1',
  phone: '1234567890',
};

export const mockMessageDeleteRequest: MessageDeleteRequest = {
  message_id: 'msg1',
  phone: '1234567890',
};

export const mockMessageReactRequest: MessageReactRequest = {
  message_id: 'msg1',
  phone: '1234567890',
  emoji: '👍',
};

export const mockMessageUpdateRequest: MessageUpdateRequest = {
  message_id: 'msg1',
  phone: '1234567890',
  message: 'Updated message',
};

export const mockMessageReadRequest: MessageReadRequest = {
  message_id: 'msg1',
  phone: '1234567890',
};

export const mockMessageStarRequest: MessageStarRequest = {
  message_id: 'msg1',
  phone: '1234567890',
};

export const mockMessageUnstarRequest: MessageUnstarRequest = {
  message_id: 'msg1',
  phone: '1234567890',
};

export const mockMessageResponse: MessageResponse = {
  code: '200',
  message: 'ok',
  results: {
    message_id: 'msg1',
    status: 'success',
  },
};

export const mockMessageDownloadResponse: MessageDownloadResponse = {
  code: '200',
  message: 'ok',
  results: {
    status: 'Media downloaded successfully',
    mime_type: 'image/jpeg',
    file_size: 12345,
    file_name: 'image.jpg',
    data: 'base64data==',
  },
};
