import { GowaChatApi } from './chat.api';
import { Axios } from 'axios';
import { mock } from 'jest-mock-extended';
import {
  mockChatListResponse,
  mockChatMessagesResponse,
  mockLabelChatRequest,
  mockLabelChatResponse,
  mockPinChatRequest,
  mockPinChatResponse,
} from './chat.mocks';

describe('GowaChatApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let gowaChatApi: GowaChatApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    gowaChatApi = new GowaChatApi(axiosMock);
  });

  it('should call /chats and return ChatListResponse', async () => {
    const mockResponse = { data: mockChatListResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaChatApi.listChats();
    expect(axiosMock.get).toHaveBeenCalledWith('/chats', { params: undefined });
    expect(response).toEqual(mockResponse);
  });

  it('should call /chat/:jid/messages and return ChatMessagesResponse', async () => {
    const mockResponse = { data: mockChatMessagesResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaChatApi.getChatMessages('jid1');
    expect(axiosMock.get).toHaveBeenCalledWith('/chat/jid1/messages', { params: undefined });
    expect(response).toEqual(mockResponse);
  });

  it('should call /chat/:jid/label and return LabelChatResponse', async () => {
    const payload = mockLabelChatRequest;
    const mockResponse = { data: mockLabelChatResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaChatApi.labelChat('jid1', payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/chat/jid1/label', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /chat/:jid/pin and return PinChatResponse', async () => {
    const payload = mockPinChatRequest;
    const mockResponse = { data: mockPinChatResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaChatApi.pinChat('jid1', payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/chat/jid1/pin', payload);
    expect(response).toEqual(mockResponse);
  });
});
