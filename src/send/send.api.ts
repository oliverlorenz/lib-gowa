import { Axios, AxiosResponse } from 'axios';
import {
  SendMessageRequest,
  SendImageRequest,
  SendAudioBaseRequest,
  SendFileByBlobRequest,
  SendVideoBaseRequest,
  SendContactRequest,
  SendLinkRequest,
  SendLocationRequest,
  SendPollRequest,
  SendPresenceRequest,
  SendChatPresenceRequest,
  SendResponse
} from './send.types';

export class GowaSendApi {
  constructor(private axios: Axios) {}

  async sendMessage(payload: SendMessageRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/message', payload);
  }

  async sendImage(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/image', payload);
  }

  async sendAudio(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/audio', payload);
  }

  async sendFile(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/file', payload);
  }

  async sendSticker(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/sticker', payload);
  }

  async sendVideo(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/video', payload);
  }

  async sendContact(payload: SendContactRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/contact', payload);
  }

  async sendLink(payload: SendLinkRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/link', payload);
  }

  async sendLocation(payload: SendLocationRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/location', payload);
  }

  async sendPoll(payload: SendPollRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/poll', payload);
  }

  async sendPresence(payload: SendPresenceRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/presence', payload);
  }

  async sendChatPresence(payload: SendChatPresenceRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/chat-presence', payload);
  }
}
