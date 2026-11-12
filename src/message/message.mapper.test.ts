import { beforeEach, describe, expect, it } from 'vitest';
import { MessageMapper } from './message.mapper.js';
import {
  mockMessageDownloadResponse,
  mockMessageRevokeRequest,
  mockMessageDeleteRequest,
  mockMessageReactRequest,
  mockMessageUpdateRequest,
  mockMessageReadRequest,
  mockMessageStarRequest,
  mockMessageUnstarRequest,
  mockMessageResponse,
} from './message.mocks.js';

describe('MessageMapper', () => {
  let mapper: MessageMapper;

  beforeEach(() => {
    mapper = new MessageMapper();
  });

  it('maps MessageRevokeDto to MessageRevokeRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890' };
    expect(mapper.toMessageRevokeRequest(dto)).toEqual(mockMessageRevokeRequest);
  });

  it('maps MessageDeleteDto to MessageDeleteRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890' };
    expect(mapper.toMessageDeleteRequest(dto)).toEqual(mockMessageDeleteRequest);
  });

  it('maps MessageReactDto to MessageReactRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890', emoji: '👍' };
    expect(mapper.toMessageReactRequest(dto)).toEqual(mockMessageReactRequest);
  });

  it('maps MessageUpdateDto to MessageUpdateRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890', message: 'Updated message' };
    expect(mapper.toMessageUpdateRequest(dto)).toEqual(mockMessageUpdateRequest);
  });

  it('maps MessageReadDto to MessageReadRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890' };
    expect(mapper.toMessageReadRequest(dto)).toEqual(mockMessageReadRequest);
  });

  it('maps MessageStarDto to MessageStarRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890' };
    expect(mapper.toMessageStarRequest(dto)).toEqual(mockMessageStarRequest);
  });

  it('maps MessageUnstarDto to MessageUnstarRequest', () => {
    const dto = { messageId: 'msg1', phone: '1234567890' };
    expect(mapper.toMessageUnstarRequest(dto)).toEqual(mockMessageUnstarRequest);
  });

  it('maps MessageResponse to MessageResponseDto', () => {
    expect(mapper.toMessageResponseDto(mockMessageResponse)).toEqual({
      code: '200',
      message: 'ok',
      results: {
        messageId: 'msg1',
        status: 'success',
      },
    });
  });

  it('maps MessageDownloadResponse to MessageDownloadResponseDto', () => {
    expect(mapper.toMessageDownloadResponseDto(mockMessageDownloadResponse)).toEqual({
      code: '200',
      message: 'ok',
      results: {
        status: 'Media downloaded successfully',
        mimeType: 'image/jpeg',
        fileSize: 12345,
        fileName: 'image.jpg',
        data: 'base64data==',
      },
    });
  });
});
