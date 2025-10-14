import { MessageService } from './message.service';
import { MessageApi } from './message.api';
import { MessageMapper } from './message.mapper';
import { mock } from 'jest-mock-extended';
import {
  mockMessageRevokeRequest,
  mockMessageDeleteRequest,
  mockMessageReactRequest,
  mockMessageUpdateRequest,
  mockMessageReadRequest,
  mockMessageStarRequest,
  mockMessageUnstarRequest,
  mockMessageResponse,
} from './message.mocks';
import { AxiosInstance } from 'axios';

describe('MessageService', () => {
  let apiMock: jest.Mocked<MessageApi>;
  let mapperMock: jest.Mocked<MessageMapper>;
  let service: MessageService;

  beforeEach(() => {
    apiMock = mock<MessageApi>();
    mapperMock = mock<MessageMapper>();
    service = new MessageService(apiMock, mapperMock);
  });

  // Revoke
  it('revokeMessage returns MessageResponseDto', async () => {
    apiMock.revokeMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.revokeMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.revokeMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageRevokeRequest.mockReturnValueOnce(mockMessageRevokeRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.revokeMessageOrFail(dto)).rejects.toThrow('Revoke message failed');
  });

  // Delete
  it('deleteMessage returns MessageResponseDto', async () => {
    apiMock.deleteMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.deleteMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.deleteMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageDeleteRequest.mockReturnValueOnce(mockMessageDeleteRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.deleteMessageOrFail(dto)).rejects.toThrow('Delete message failed');
  });

  // React
  it('reactMessage returns MessageResponseDto', async () => {
    apiMock.reactMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.reactMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.reactMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageReactRequest.mockReturnValueOnce(mockMessageReactRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890', emoji: '👍' };
    await expect(service.reactMessageOrFail(dto)).rejects.toThrow('React to message failed');
  });

  // Update
  it('updateMessage returns MessageResponseDto', async () => {
    apiMock.updateMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.updateMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.updateMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageUpdateRequest.mockReturnValueOnce(mockMessageUpdateRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890', message: 'Updated message' };
    await expect(service.updateMessageOrFail(dto)).rejects.toThrow('Update message failed');
  });

  // Read
  it('readMessage returns MessageResponseDto', async () => {
    apiMock.readMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.readMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.readMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageReadRequest.mockReturnValueOnce(mockMessageReadRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.readMessageOrFail(dto)).rejects.toThrow('Read message failed');
  });

  // Star
  it('starMessage returns MessageResponseDto', async () => {
    apiMock.starMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.starMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.starMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageStarRequest.mockReturnValueOnce(mockMessageStarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.starMessageOrFail(dto)).rejects.toThrow('Star message failed');
  });

  // Unstar
  it('unstarMessage returns MessageResponseDto', async () => {
    apiMock.unstarMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.unstarMessage.mockResolvedValueOnce({ data: mockMessageResponse } as any);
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
    apiMock.unstarMessage.mockResolvedValueOnce({} as any);
    mapperMock.toMessageUnstarRequest.mockReturnValueOnce(mockMessageUnstarRequest);
    mapperMock.toMessageResponseDto.mockReturnValueOnce(undefined as any);
    const dto = { messageId: 'msg1', phone: '1234567890' };
    await expect(service.unstarMessageOrFail(dto)).rejects.toThrow('Unstar message failed');
  });

  describe('createInstance', () => {
    it('creates an MessageService instance with provided AxiosInstance', () => {
      const axiosMock = mock<AxiosInstance>();
      const serviceInstance = MessageService.createInstance(axiosMock);
      expect(serviceInstance).toBeInstanceOf(MessageService);
    });
  });
});
