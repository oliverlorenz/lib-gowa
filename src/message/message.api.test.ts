import { MessageApi } from './message.api';
import { Axios } from 'axios';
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

describe('MessageApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let messageApi: MessageApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    messageApi = new MessageApi(axiosMock);
  });

  it('should call /message/:id/revoke and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.revokeMessage('msg1', mockMessageRevokeRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/revoke', mockMessageRevokeRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });

  it('should call /message/:id/delete and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.deleteMessage('msg1', mockMessageDeleteRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/delete', mockMessageDeleteRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });

  it('should call /message/:id/reaction and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.reactMessage('msg1', mockMessageReactRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/reaction', mockMessageReactRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });

  it('should call /message/:id/update and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.updateMessage('msg1', mockMessageUpdateRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/update', mockMessageUpdateRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });

  it('should call /message/:id/read and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.readMessage('msg1', mockMessageReadRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/read', mockMessageReadRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });

  it('should call /message/:id/star and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.starMessage('msg1', mockMessageStarRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/star', mockMessageStarRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });

  it('should call /message/:id/unstar and return MessageResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockMessageResponse });
    const response = await messageApi.unstarMessage('msg1', mockMessageUnstarRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/message/msg1/unstar', mockMessageUnstarRequest);
    expect(response).toEqual({ data: mockMessageResponse });
  });
});
