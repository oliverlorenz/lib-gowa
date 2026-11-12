import { beforeEach, describe, expect, it, type Mocked } from 'vitest';
import { MessageService } from './message.service.js';
import { MessageMapper } from './message.mapper.js';
import { mock } from 'vitest-mock-extended';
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
import { AxiosInstance } from 'axios';

describe('MessageService', () => {
  let axiosMock: Mocked<AxiosInstance>;
  let mapperMock: Mocked<MessageMapper>;
  let service: MessageService;

  beforeEach(() => {
    axiosMock = mock<AxiosInstance>();
    mapperMock = mock<MessageMapper>();
    service = new MessageService(axiosMock, mapperMock);
  });

  // Revoke
  it('revokeMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageRevokeRequest.mockReturnValueOnce(mockMessageRevokeRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.revokeMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('revokeMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageRevokeRequest.mockReturnValueOnce(mockMessageRevokeRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.revokeMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('revokeMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageRevokeRequest.mockReturnValueOnce(mockMessageRevokeRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.revokeMessageOrFail(dto)).rejects.toThrow('Revoke message failed');
  });

  // Delete
  it('deleteMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageDeleteRequest.mockReturnValueOnce(mockMessageDeleteRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.deleteMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('deleteMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageDeleteRequest.mockReturnValueOnce(mockMessageDeleteRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.deleteMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('deleteMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageDeleteRequest.mockReturnValueOnce(mockMessageDeleteRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.deleteMessageOrFail(dto)).rejects.toThrow('Delete message failed');
  });

  // React
  it('reactMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageReactRequest.mockReturnValueOnce(mockMessageReactRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890', emoji: '👍' };
    const result = await service.reactMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('reactMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageReactRequest.mockReturnValueOnce(mockMessageReactRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890', emoji: '👍' };
    const result = await service.reactMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('reactMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageReactRequest.mockReturnValueOnce(mockMessageReactRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890', emoji: '👍' };
    await expect(service.reactMessageOrFail(dto)).rejects.toThrow('React to message failed');
  });

  // Update
  it('updateMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageUpdateRequest.mockReturnValueOnce(mockMessageUpdateRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890', message: 'Updated message' };
    const result = await service.updateMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('updateMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageUpdateRequest.mockReturnValueOnce(mockMessageUpdateRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890', message: 'Updated message' };
    const result = await service.updateMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('updateMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageUpdateRequest.mockReturnValueOnce(mockMessageUpdateRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890', message: 'Updated message' };
    await expect(service.updateMessageOrFail(dto)).rejects.toThrow('Update message failed');
  });

  // Read
  it('readMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageReadRequest.mockReturnValueOnce(mockMessageReadRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.readMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('readMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageReadRequest.mockReturnValueOnce(mockMessageReadRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.readMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('readMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageReadRequest.mockReturnValueOnce(mockMessageReadRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.readMessageOrFail(dto)).rejects.toThrow('Read message failed');
  });

  // Star
  it('starMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageStarRequest.mockReturnValueOnce(mockMessageStarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.starMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('starMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageStarRequest.mockReturnValueOnce(mockMessageStarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.starMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('starMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageStarRequest.mockReturnValueOnce(mockMessageStarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.starMessageOrFail(dto)).rejects.toThrow('Star message failed');
  });

  // Unstar
  it('unstarMessage returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageUnstarRequest.mockReturnValueOnce(mockMessageUnstarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.unstarMessage(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('unstarMessageOrFail returns MessageResponseDto', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse } as any);
    mapperMock.toMessageUnstarRequest.mockReturnValueOnce(mockMessageUnstarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
    const dto = { messageId: 'msg1', phone: '1234567890' };
    const result = await service.unstarMessageOrFail(dto);
    expect(result).toEqual({
      code: '200',
      message: 'ok',
      results: { messageId: 'msg1', status: 'success' },
    });
  });
  it('unstarMessageOrFail throws error if undefined', async () => {
    axiosMock.post.mockResolvedValueOnce({} as any);
    mapperMock.toMessageUnstarRequest.mockReturnValueOnce(mockMessageUnstarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.unstarMessageOrFail(dto)).rejects.toThrow('Unstar message failed');
  });

  // Download
  it('downloadMessageMedia returns MessageDownloadResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockMessageDownloadResponse } as any);
    mapperMock.toMessageDownloadResponseDto.mockReturnValueOnce({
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
    const result = await service.downloadMessageMedia('msg1', '1234567890@s.whatsapp.net');
    expect(result).toEqual({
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
  it('downloadMessageMediaOrFail returns MessageDownloadResponseDto', async () => {
    axiosMock.get.mockResolvedValueOnce({ data: mockMessageDownloadResponse } as any);
    mapperMock.toMessageDownloadResponseDto.mockReturnValueOnce({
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
    const result = await service.downloadMessageMediaOrFail('msg1', '1234567890@s.whatsapp.net');
    expect(result).toEqual({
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
  it('downloadMessageMediaOrFail throws error if undefined', async () => {
    axiosMock.get.mockResolvedValueOnce({} as any);
    mapperMock.toMessageDownloadResponseDto.mockReturnValueOnce(undefined as any);
    await expect(
      service.downloadMessageMediaOrFail('msg1', '1234567890@s.whatsapp.net'),
    ).rejects.toThrow('Download message media failed');
  });

  describe('create', () => {
    it('creates an MessageService instance with provided AxiosInstance', () => {
      const axiosInstance = mock<AxiosInstance>();
      const serviceInstance = MessageService.create(axiosInstance);
      expect(serviceInstance).toBeInstanceOf(MessageService);
    });
  });
});
