import { Axios, AxiosResponse } from 'axios';
import {
  SendMessageRequest,
  SendContactRequest,
  SendLinkRequest,
  SendLocationRequest,
  SendPollRequest,
  SendPresenceRequest,
  SendChatPresenceRequest,
  SendResponse,
} from './send.types';

export class GowaSendApi {
  constructor(private axios: Axios) {}

  public async sendMessage(payload: SendMessageRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/message', payload);
  }

  public async sendImage(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/image', payload);
  }

  public async sendAudio(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/audio', payload);
  }

  public async sendFile(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/file', payload);
  }

  public async sendSticker(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/sticker', payload);
  }

  public async sendVideo(payload: FormData): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/video', payload);
  }

  public async sendContact(payload: SendContactRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/contact', payload);
  }

  public async sendLink(payload: SendLinkRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/link', payload);
  }

  public async sendLocation(payload: SendLocationRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/location', payload);
  }

  public async sendPoll(payload: SendPollRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/poll', payload);
  }

  public async sendPresence(payload: SendPresenceRequest): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/presence', payload);
  }

  public async sendChatPresence(
    payload: SendChatPresenceRequest,
  ): Promise<AxiosResponse<SendResponse>> {
    return await this.axios.post<SendResponse>('/send/chat-presence', payload);
  }
}
