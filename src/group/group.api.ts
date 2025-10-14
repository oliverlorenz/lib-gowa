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
  SetGroupPhotoRequest,
  SetGroupNameRequest,
  SetGroupLockedRequest,
  SetGroupAnnounceRequest,
  SetGroupTopicRequest,
  GetGroupInviteLinkRequest
} from './group.types';

export class GowaGroupApi {
  constructor(private axios: Axios) {}

  async getGroupInfo(params: GroupInfoRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/info', { params });
  }

  async createGroup(payload: CreateGroupRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group', payload);
  }

  async getGroupParticipants(params: GetGroupParticipantsRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/participants', { params });
  }

  async addParticipantToGroup(payload: ManageParticipantRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants', payload);
  }

  async exportGroupParticipants(params: ExportGroupParticipantsRequest): Promise<AxiosResponse<Blob>> {
    return await this.axios.get('/group/participants/export', { params, responseType: 'blob' });
  }

  async removeParticipantFromGroup(payload: ManageParticipantRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants/remove', payload);
  }

  async promoteParticipantToAdmin(payload: ManageParticipantRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants/promote', payload);
  }

  async demoteParticipantToMember(payload: ManageParticipantRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participants/demote', payload);
  }

  async joinGroupWithLink(payload: JoinGroupWithLinkRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/join-with-link', payload);
  }

  async getGroupInfoFromLink(params: GetGroupInfoFromLinkRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/info-from-link', { params });
  }

  async getGroupParticipantRequests(params: GetGroupParticipantRequestsRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/participant-requests', { params });
  }

  async approveGroupParticipantRequest(payload: ApproveOrRejectParticipantRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participant-requests/approve', payload);
  }

  async rejectGroupParticipantRequest(payload: ApproveOrRejectParticipantRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/participant-requests/reject', payload);
  }

  async leaveGroup(payload: LeaveGroupRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/leave', payload);
  }

  async setGroupPhoto(payload: FormData): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/photo', payload);
  }

  async setGroupName(payload: SetGroupNameRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/name', payload);
  }

  async setGroupLocked(payload: SetGroupLockedRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/locked', payload);
  }

  async setGroupAnnounce(payload: SetGroupAnnounceRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/announce', payload);
  }

  async setGroupTopic(payload: SetGroupTopicRequest): Promise<AxiosResponse<any>> {
    return await this.axios.post('/group/topic', payload);
  }

  async getGroupInviteLink(params: GetGroupInviteLinkRequest): Promise<AxiosResponse<any>> {
    return await this.axios.get('/group/invite-link', { params });
  }
}
