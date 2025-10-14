import { GowaSendApi } from './send.api';
import { Axios } from 'axios';
import { mock } from 'jest-mock-extended';
import {
  mockSendMessageRequest,
  mockSendResponse,
  mockSendLinkDto,
  mockSendLocationDto,
  mockSendPresenceDto,
  mockSendChatPresenceDto,
} from './send.mocks';

const mockSendContactRequest = {
  phone: '1234567890',
  contact_name: 'John Doe',
  contact_phone: '0987654321',
  is_forwarded: false,
  duration: 10,
};

const mockSendPollRequest = {
  phone: '1234567890',
  question: 'Favorite color?',
  options: ['Red', 'Blue', 'Green'],
  max_answer: 1,
  duration: 10,
};

describe('GowaSendApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let api: GowaSendApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    api = new GowaSendApi(axiosMock);
  });

  it('should call /send/message and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendMessage(mockSendMessageRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/message', mockSendMessageRequest);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/image and return SendResponse', async () => {
    const formData = new FormData();
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendImage(formData);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/image', formData);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/audio and return SendResponse', async () => {
    const formData = new FormData();
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendAudio(formData);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/audio', formData);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/file and return SendResponse', async () => {
    const formData = new FormData();
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendFile(formData);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/file', formData);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/sticker and return SendResponse', async () => {
    const formData = new FormData();
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendSticker(formData);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/sticker', formData);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/video and return SendResponse', async () => {
    const formData = new FormData();
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendVideo(formData);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/video', formData);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/contact and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendContact(mockSendContactRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/contact', mockSendContactRequest);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/link and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendLink(mockSendLinkDto);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/link', mockSendLinkDto);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/location and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendLocation(mockSendLocationDto);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/location', mockSendLocationDto);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/poll and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendPoll(mockSendPollRequest);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/poll', mockSendPollRequest);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/presence and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendPresence(mockSendPresenceDto);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/presence', mockSendPresenceDto);
    expect(response).toEqual({ data: mockSendResponse });
  });

  it('should call /send/chat-presence and return SendResponse', async () => {
    axiosMock.post.mockResolvedValueOnce({ data: mockSendResponse });
    const response = await api.sendChatPresence(mockSendChatPresenceDto);
    expect(axiosMock.post).toHaveBeenCalledWith('/send/chat-presence', mockSendChatPresenceDto);
    expect(response).toEqual({ data: mockSendResponse });
  });
});
