import { type AxiosInstance } from 'axios';
import { GroupMapper } from './group.mapper.js';
import {
  type GroupInfoRequest,
  type GroupInfoDto,
  type CreateGroupDto,
  type CreateGroupResponseDto,
  type GetGroupParticipantsRequest,
  type GroupParticipantsDto,
  type ManageParticipantDto,
  type ManageParticipantRequest,
  type ManageParticipantResponseDto,
  type ExportGroupParticipantsRequest,
  type JoinGroupWithLinkRequest,
  type GenericResponseDto,
  type GetGroupInfoFromLinkRequest,
  type GroupInfoFromLinkDto,
  type GetGroupParticipantRequestsRequest,
  type GroupParticipantRequestListDto,
  type ApproveOrRejectParticipantRequest,
  type LeaveGroupRequest,
  type SetGroupPhotoDto,
  type SetGroupPhotoResponseDto,
  type SetGroupNameRequest,
  type SetGroupLockedRequest,
  type SetGroupAnnounceRequest,
  type SetGroupTopicRequest,
  type GetGroupInviteLinkRequest,
  type GetGroupInviteLinkResponseDto,
} from './group.types.js';

export class GroupService {
  public static create(axios: AxiosInstance): GroupService {
    return new GroupService(axios, new GroupMapper());
  }

  constructor(
    private readonly axios: AxiosInstance,
    private readonly mapper: GroupMapper,
  ) {}

  public async getGroupInfo(request: GroupInfoRequest): Promise<GroupInfoDto | undefined> {
    const response = await this.axios.get('/group/info', { params: request });
    return response.data !== undefined ? this.mapper.toGroupInfoDto(response.data) : undefined;
  }
  public async getGroupInfoOrFail(request: GroupInfoRequest): Promise<GroupInfoDto> {
    const result = await this.getGroupInfo(request);
    if (!result) throw new Error('Group info not found');
    return result;
  }

  public async createGroup(dto: CreateGroupDto): Promise<CreateGroupResponseDto | undefined> {
    const response = await this.axios.post('/group', dto);
    return response.data !== undefined
      ? this.mapper.toCreateGroupResponseDto(response.data)
      : undefined;
  }
  public async createGroupOrFail(dto: CreateGroupDto): Promise<CreateGroupResponseDto> {
    const result = await this.createGroup(dto);
    if (!result) throw new Error('Create group failed');
    return result;
  }

  public async getGroupParticipants(
    request: GetGroupParticipantsRequest,
  ): Promise<GroupParticipantsDto | undefined> {
    const response = await this.axios.get('/group/participants', { params: request });
    return response.data !== undefined
      ? this.mapper.toGroupParticipantsDto(response.data)
      : undefined;
  }
  public async getGroupParticipantsOrFail(
    request: GetGroupParticipantsRequest,
  ): Promise<GroupParticipantsDto> {
    const result = await this.getGroupParticipants(request);
    if (!result) throw new Error('Group participants not found');
    return result;
  }

  public async addParticipantToGroup(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.axios.post('/group/participants', payload);
    return response.data !== undefined
      ? this.mapper.toManageParticipantResponseDto(response.data)
      : undefined;
  }
  public async addParticipantToGroupOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.addParticipantToGroup(dto);
    if (!result) throw new Error('Add participant to group failed');
    return result;
  }

  public async exportGroupParticipants(
    request: ExportGroupParticipantsRequest,
  ): Promise<Blob | undefined> {
    const response = await this.axios.get('/group/participants/export', {
      params: request,
      responseType: 'blob',
    });
    return response.data;
  }
  public async exportGroupParticipantsOrFail(
    request: ExportGroupParticipantsRequest,
  ): Promise<Blob> {
    const result = await this.exportGroupParticipants(request);
    if (!result) throw new Error('Export group participants failed');
    return result;
  }

  public async removeParticipantFromGroup(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.axios.post('/group/participants/remove', payload);
    return response.data !== undefined
      ? this.mapper.toManageParticipantResponseDto(response.data)
      : undefined;
  }
  public async removeParticipantFromGroupOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.removeParticipantFromGroup(dto);
    if (!result) throw new Error('Remove participant from group failed');
    return result;
  }

  public async promoteParticipantToAdmin(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.axios.post('/group/participants/promote', payload);
    return response.data !== undefined
      ? this.mapper.toManageParticipantResponseDto(response.data)
      : undefined;
  }
  public async promoteParticipantToAdminOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.promoteParticipantToAdmin(dto);
    if (!result) throw new Error('Promote participant to admin failed');
    return result;
  }

  public async demoteParticipantToMember(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.axios.post('/group/participants/demote', payload);
    return response.data !== undefined
      ? this.mapper.toManageParticipantResponseDto(response.data)
      : undefined;
  }
  public async demoteParticipantToMemberOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.demoteParticipantToMember(dto);
    if (!result) throw new Error('Demote participant to member failed');
    return result;
  }

  public async joinGroupWithLink(
    dto: JoinGroupWithLinkRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/join-with-link', dto);
    return response.data as GenericResponseDto;
  }
  public async joinGroupWithLinkOrFail(dto: JoinGroupWithLinkRequest): Promise<GenericResponseDto> {
    const result = await this.joinGroupWithLink(dto);
    if (!result) throw new Error('Join group with link failed');
    return result;
  }

  public async getGroupInfoFromLink(
    request: GetGroupInfoFromLinkRequest,
  ): Promise<GroupInfoFromLinkDto | undefined> {
    const response = await this.axios.get('/group/info-from-link', { params: request });
    return response.data !== undefined
      ? this.mapper.toGroupInfoFromLinkDto(response.data)
      : undefined;
  }
  public async getGroupInfoFromLinkOrFail(
    request: GetGroupInfoFromLinkRequest,
  ): Promise<GroupInfoFromLinkDto> {
    const result = await this.getGroupInfoFromLink(request);
    if (!result) throw new Error('Group info from link not found');
    return result;
  }

  public async getGroupParticipantRequests(
    request: GetGroupParticipantRequestsRequest,
  ): Promise<GroupParticipantRequestListDto | undefined> {
    const response = await this.axios.get('/group/participant-requests', { params: request });
    return response.data !== undefined
      ? this.mapper.toGroupParticipantRequestListDto(response.data)
      : undefined;
  }
  public async getGroupParticipantRequestsOrFail(
    request: GetGroupParticipantRequestsRequest,
  ): Promise<GroupParticipantRequestListDto> {
    const result = await this.getGroupParticipantRequests(request);
    if (!result) throw new Error('Group participant requests not found');
    return result;
  }

  public async approveGroupParticipantRequest(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/participant-requests/approve', dto);
    return response.data as GenericResponseDto;
  }
  public async approveGroupParticipantRequestOrFail(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto> {
    const result = await this.approveGroupParticipantRequest(dto);
    if (!result) throw new Error('Approve group participant request failed');
    return result;
  }

  public async rejectGroupParticipantRequest(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/participant-requests/reject', dto);
    return response.data as GenericResponseDto;
  }
  public async rejectGroupParticipantRequestOrFail(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto> {
    const result = await this.rejectGroupParticipantRequest(dto);
    if (!result) throw new Error('Reject group participant request failed');
    return result;
  }

  public async leaveGroup(dto: LeaveGroupRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/leave', dto);
    return response.data as GenericResponseDto;
  }
  public async leaveGroupOrFail(dto: LeaveGroupRequest): Promise<GenericResponseDto> {
    const result = await this.leaveGroup(dto);
    if (!result) throw new Error('Leave group failed');
    return result;
  }

  public async setGroupPhoto(dto: SetGroupPhotoDto): Promise<SetGroupPhotoResponseDto | undefined> {
    const formData = new FormData();
    formData.append('group_id', dto.groupId);
    if (dto.photo) formData.append('photo', dto.photo);
    const response = await this.axios.post('/group/photo', formData);
    return response.data !== undefined
      ? this.mapper.toSetGroupPhotoResponseDto(response.data)
      : undefined;
  }
  public async setGroupPhotoOrFail(dto: SetGroupPhotoDto): Promise<SetGroupPhotoResponseDto> {
    const result = await this.setGroupPhoto(dto);
    if (!result) throw new Error('Set group photo failed');
    return result;
  }

  public async setGroupName(dto: SetGroupNameRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/name', dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupNameOrFail(dto: SetGroupNameRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupName(dto);
    if (!result) throw new Error('Set group name failed');
    return result;
  }

  public async setGroupLocked(dto: SetGroupLockedRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/locked', dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupLockedOrFail(dto: SetGroupLockedRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupLocked(dto);
    if (!result) throw new Error('Set group locked failed');
    return result;
  }

  public async setGroupAnnounce(
    dto: SetGroupAnnounceRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/announce', dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupAnnounceOrFail(dto: SetGroupAnnounceRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupAnnounce(dto);
    if (!result) throw new Error('Set group announce failed');
    return result;
  }

  public async setGroupTopic(dto: SetGroupTopicRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.axios.post('/group/topic', dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupTopicOrFail(dto: SetGroupTopicRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupTopic(dto);
    if (!result) throw new Error('Set group topic failed');
    return result;
  }

  public async getGroupInviteLink(
    request: GetGroupInviteLinkRequest,
  ): Promise<GetGroupInviteLinkResponseDto | undefined> {
    const response = await this.axios.get('/group/invite-link', { params: request });
    return response.data !== undefined
      ? this.mapper.toGetGroupInviteLinkResponseDto(response.data)
      : undefined;
  }
  public async getGroupInviteLinkOrFail(
    request: GetGroupInviteLinkRequest,
  ): Promise<GetGroupInviteLinkResponseDto> {
    const result = await this.getGroupInviteLink(request);
    if (!result) throw new Error('Get group invite link failed');
    return result;
  }
}
