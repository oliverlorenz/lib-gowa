import { Axios, AxiosResponse } from 'axios';
import {
  GroupInfoRequest,
  CreateGroupRequest,
  GetGroupParticipantsRequest,
  ManageParticipantRequest,
  ExportGroupParticipantsRequest,
  JoinGroupWithLinkRequest,
  GetGroupInfoFromLinkRequest,
  GetGroupParticipantRequestsRequest,
  ApproveOrRejectParticipantRequest,
  LeaveGroupRequest,
  SetGroupNameRequest,
  SetGroupLockedRequest,
  SetGroupAnnounceRequest,
  SetGroupTopicRequest,
  GetGroupInviteLinkRequest,
} from './group.types';

export class GowaGroupApi {
  constructor(private axios: Axios) {}

  public async getGroupInfo(params: GroupInfoRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/info', { params });
  }

  public async createGroup(payload: CreateGroupRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group', payload);
  }

  public async getGroupParticipants(
    params: GetGroupParticipantsRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/participants', { params });
  }

  public async addParticipantToGroup(
    payload: ManageParticipantRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants', payload);
  }

  public async exportGroupParticipants(
    params: ExportGroupParticipantsRequest,
  ): Promise<AxiosResponse<Blob>> {
    return await this.axios.get('/group/participants/export', { params, responseType: 'blob' });
  }

  public async removeParticipantFromGroup(
    payload: ManageParticipantRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants/remove', payload);
  }

  public async promoteParticipantToAdmin(
    payload: ManageParticipantRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants/promote', payload);
  }

  public async demoteParticipantToMember(
    payload: ManageParticipantRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants/demote', payload);
  }

  public async joinGroupWithLink(payload: JoinGroupWithLinkRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/join-with-link', payload);
  }

  public async getGroupInfoFromLink(
    params: GetGroupInfoFromLinkRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/info-from-link', { params });
  }

  public async getGroupParticipantRequests(
    params: GetGroupParticipantRequestsRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/participant-requests', { params });
  }

  public async approveGroupParticipantRequest(
    payload: ApproveOrRejectParticipantRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participant-requests/approve', payload);
  }

  public async rejectGroupParticipantRequest(
    payload: ApproveOrRejectParticipantRequest,
  ): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participant-requests/reject', payload);
  }

  public async leaveGroup(payload: LeaveGroupRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/leave', payload);
  }

  public async setGroupPhoto(payload: FormData): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/photo', payload);
  }

  public async setGroupName(payload: SetGroupNameRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/name', payload);
  }

  public async setGroupLocked(payload: SetGroupLockedRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/locked', payload);
  }

  public async setGroupAnnounce(payload: SetGroupAnnounceRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/announce', payload);
  }

  public async setGroupTopic(payload: SetGroupTopicRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/topic', payload);
  }

  public async getGroupInviteLink(params: GetGroupInviteLinkRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/invite-link', { params });
  }
}
