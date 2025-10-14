import { AxiosInstance } from 'axios';
import { GroupApi } from './group.api';
import { GroupMapper } from './group.mapper';
import {
  GroupInfoRequest,
  GroupInfoDto,
  CreateGroupDto,
  CreateGroupResponseDto,
  GetGroupParticipantsRequest,
  GroupParticipantsDto,
  ManageParticipantDto,
  ManageParticipantRequest,
  ManageParticipantResponseDto,
  ExportGroupParticipantsRequest,
  JoinGroupWithLinkRequest,
  GenericResponseDto,
  GetGroupInfoFromLinkRequest,
  GroupInfoFromLinkDto,
  GetGroupParticipantRequestsRequest,
  GroupParticipantRequestListDto,
  ApproveOrRejectParticipantRequest,
  LeaveGroupRequest,
  SetGroupPhotoDto,
  SetGroupPhotoResponseDto,
  SetGroupNameRequest,
  SetGroupLockedRequest,
  SetGroupAnnounceRequest,
  SetGroupTopicRequest,
  GetGroupInviteLinkRequest,
  GetGroupInviteLinkResponseDto,
} from './group.types';

export class GroupService {
  constructor(
    private readonly gowaGroupApi: GroupApi,
    private readonly mapper: GroupMapper,
  ) {}

  public static createInstance(axios: AxiosInstance): GroupService {
    return new GroupService(new GroupApi(axios), new GroupMapper());
  }

  /////////////////////////////////////////////////////////////////////////////
  // Group Info
  /////////////////////////////////////////////////////////////////////////////
  public async getGroupInfo(request: GroupInfoRequest): Promise<GroupInfoDto | undefined> {
    const response = await this.gowaGroupApi.getGroupInfo(request);
    return response.data ? this.mapper.toGroupInfoDto(response.data) : undefined;
  }
  public async getGroupInfoOrFail(request: GroupInfoRequest): Promise<GroupInfoDto> {
    const result = await this.getGroupInfo(request);
    if (!result) throw new Error('Group info not found');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Create Group
  /////////////////////////////////////////////////////////////////////////////
  public async createGroup(dto: CreateGroupDto): Promise<CreateGroupResponseDto | undefined> {
    const response = await this.gowaGroupApi.createGroup(dto);
    return response.data ? this.mapper.toCreateGroupResponseDto(response.data) : undefined;
  }
  public async createGroupOrFail(dto: CreateGroupDto): Promise<CreateGroupResponseDto> {
    const result = await this.createGroup(dto);
    if (!result) throw new Error('Create group failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get Group Participants
  /////////////////////////////////////////////////////////////////////////////
  public async getGroupParticipants(
    request: GetGroupParticipantsRequest,
  ): Promise<GroupParticipantsDto | undefined> {
    const response = await this.gowaGroupApi.getGroupParticipants(request);
    return response.data ? this.mapper.toGroupParticipantsDto(response.data) : undefined;
  }
  public async getGroupParticipantsOrFail(
    request: GetGroupParticipantsRequest,
  ): Promise<GroupParticipantsDto> {
    const result = await this.getGroupParticipants(request);
    if (!result) throw new Error('Group participants not found');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Add Participant To Group
  /////////////////////////////////////////////////////////////////////////////
  public async addParticipantToGroup(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.gowaGroupApi.addParticipantToGroup(payload);
    return response.data ? this.mapper.toManageParticipantResponseDto(response.data) : undefined;
  }
  public async addParticipantToGroupOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.addParticipantToGroup(dto);
    if (!result) throw new Error('Add participant to group failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Export Group Participants
  /////////////////////////////////////////////////////////////////////////////
  public async exportGroupParticipants(
    request: ExportGroupParticipantsRequest,
  ): Promise<Blob | undefined> {
    const response = await this.gowaGroupApi.exportGroupParticipants(request);
    return response.data;
  }
  public async exportGroupParticipantsOrFail(
    request: ExportGroupParticipantsRequest,
  ): Promise<Blob> {
    const result = await this.exportGroupParticipants(request);
    if (!result) throw new Error('Export group participants failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Remove Participant From Group
  /////////////////////////////////////////////////////////////////////////////
  public async removeParticipantFromGroup(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.gowaGroupApi.removeParticipantFromGroup(payload);
    return response.data ? this.mapper.toManageParticipantResponseDto(response.data) : undefined;
  }
  public async removeParticipantFromGroupOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.removeParticipantFromGroup(dto);
    if (!result) throw new Error('Remove participant from group failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Promote Participant To Admin
  /////////////////////////////////////////////////////////////////////////////
  public async promoteParticipantToAdmin(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.gowaGroupApi.promoteParticipantToAdmin(payload);
    return response.data ? this.mapper.toManageParticipantResponseDto(response.data) : undefined;
  }
  public async promoteParticipantToAdminOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.promoteParticipantToAdmin(dto);
    if (!result) throw new Error('Promote participant to admin failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Demote Participant To Member
  /////////////////////////////////////////////////////////////////////////////
  public async demoteParticipantToMember(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto | undefined> {
    const payload: ManageParticipantRequest = {
      group_id: dto.groupId,
      participants: dto.participants,
    };
    const response = await this.gowaGroupApi.demoteParticipantToMember(payload);
    return response.data ? this.mapper.toManageParticipantResponseDto(response.data) : undefined;
  }
  public async demoteParticipantToMemberOrFail(
    dto: ManageParticipantDto,
  ): Promise<ManageParticipantResponseDto> {
    const result = await this.demoteParticipantToMember(dto);
    if (!result) throw new Error('Demote participant to member failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Join Group With Link
  /////////////////////////////////////////////////////////////////////////////
  public async joinGroupWithLink(
    dto: JoinGroupWithLinkRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.joinGroupWithLink(dto);
    return response.data as GenericResponseDto;
  }
  public async joinGroupWithLinkOrFail(dto: JoinGroupWithLinkRequest): Promise<GenericResponseDto> {
    const result = await this.joinGroupWithLink(dto);
    if (!result) throw new Error('Join group with link failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get Group Info From Link
  /////////////////////////////////////////////////////////////////////////////
  public async getGroupInfoFromLink(
    request: GetGroupInfoFromLinkRequest,
  ): Promise<GroupInfoFromLinkDto | undefined> {
    const response = await this.gowaGroupApi.getGroupInfoFromLink(request);
    return response.data ? this.mapper.toGroupInfoFromLinkDto(response.data) : undefined;
  }
  public async getGroupInfoFromLinkOrFail(
    request: GetGroupInfoFromLinkRequest,
  ): Promise<GroupInfoFromLinkDto> {
    const result = await this.getGroupInfoFromLink(request);
    if (!result) throw new Error('Group info from link not found');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get Group Participant Requests
  /////////////////////////////////////////////////////////////////////////////
  public async getGroupParticipantRequests(
    request: GetGroupParticipantRequestsRequest,
  ): Promise<GroupParticipantRequestListDto | undefined> {
    const response = await this.gowaGroupApi.getGroupParticipantRequests(request);
    return response.data ? this.mapper.toGroupParticipantRequestListDto(response.data) : undefined;
  }
  public async getGroupParticipantRequestsOrFail(
    request: GetGroupParticipantRequestsRequest,
  ): Promise<GroupParticipantRequestListDto> {
    const result = await this.getGroupParticipantRequests(request);
    if (!result) throw new Error('Group participant requests not found');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Approve Group Participant Request
  /////////////////////////////////////////////////////////////////////////////
  public async approveGroupParticipantRequest(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.approveGroupParticipantRequest(dto);
    return response.data as GenericResponseDto;
  }
  public async approveGroupParticipantRequestOrFail(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto> {
    const result = await this.approveGroupParticipantRequest(dto);
    if (!result) throw new Error('Approve group participant request failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Reject Group Participant Request
  /////////////////////////////////////////////////////////////////////////////
  public async rejectGroupParticipantRequest(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.rejectGroupParticipantRequest(dto);
    return response.data as GenericResponseDto;
  }
  public async rejectGroupParticipantRequestOrFail(
    dto: ApproveOrRejectParticipantRequest,
  ): Promise<GenericResponseDto> {
    const result = await this.rejectGroupParticipantRequest(dto);
    if (!result) throw new Error('Reject group participant request failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Leave Group
  /////////////////////////////////////////////////////////////////////////////
  public async leaveGroup(dto: LeaveGroupRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.leaveGroup(dto);
    return response.data as GenericResponseDto;
  }
  public async leaveGroupOrFail(dto: LeaveGroupRequest): Promise<GenericResponseDto> {
    const result = await this.leaveGroup(dto);
    if (!result) throw new Error('Leave group failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Set Group Photo
  /////////////////////////////////////////////////////////////////////////////
  public async setGroupPhoto(dto: SetGroupPhotoDto): Promise<SetGroupPhotoResponseDto | undefined> {
    const formData = new FormData();
    formData.append('group_id', dto.groupId);
    if (dto.photo) formData.append('photo', dto.photo);
    const response = await this.gowaGroupApi.setGroupPhoto(formData);
    return response.data ? this.mapper.toSetGroupPhotoResponseDto(response.data) : undefined;
  }
  public async setGroupPhotoOrFail(dto: SetGroupPhotoDto): Promise<SetGroupPhotoResponseDto> {
    const result = await this.setGroupPhoto(dto);
    if (!result) throw new Error('Set group photo failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Set Group Name
  /////////////////////////////////////////////////////////////////////////////
  public async setGroupName(dto: SetGroupNameRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.setGroupName(dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupNameOrFail(dto: SetGroupNameRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupName(dto);
    if (!result) throw new Error('Set group name failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Set Group Locked
  /////////////////////////////////////////////////////////////////////////////
  public async setGroupLocked(dto: SetGroupLockedRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.setGroupLocked(dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupLockedOrFail(dto: SetGroupLockedRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupLocked(dto);
    if (!result) throw new Error('Set group locked failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Set Group Announce
  /////////////////////////////////////////////////////////////////////////////
  public async setGroupAnnounce(
    dto: SetGroupAnnounceRequest,
  ): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.setGroupAnnounce(dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupAnnounceOrFail(dto: SetGroupAnnounceRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupAnnounce(dto);
    if (!result) throw new Error('Set group announce failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Set Group Topic
  /////////////////////////////////////////////////////////////////////////////
  public async setGroupTopic(dto: SetGroupTopicRequest): Promise<GenericResponseDto | undefined> {
    const response = await this.gowaGroupApi.setGroupTopic(dto);
    return response.data as GenericResponseDto;
  }
  public async setGroupTopicOrFail(dto: SetGroupTopicRequest): Promise<GenericResponseDto> {
    const result = await this.setGroupTopic(dto);
    if (!result) throw new Error('Set group topic failed');
    return result;
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get Group Invite Link
  /////////////////////////////////////////////////////////////////////////////
  public async getGroupInviteLink(
    request: GetGroupInviteLinkRequest,
  ): Promise<GetGroupInviteLinkResponseDto | undefined> {
    const response = await this.gowaGroupApi.getGroupInviteLink(request);
    return response.data ? this.mapper.toGetGroupInviteLinkResponseDto(response.data) : undefined;
  }
  public async getGroupInviteLinkOrFail(
    request: GetGroupInviteLinkRequest,
  ): Promise<GetGroupInviteLinkResponseDto> {
    const result = await this.getGroupInviteLink(request);
    if (!result) throw new Error('Get group invite link failed');
    return result;
  }
}
