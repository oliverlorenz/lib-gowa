import {
  type GroupInfoDto,
  type GroupInfoResponse,
  type CreateGroupResponse,
  type CreateGroupResponseDto,
  type GroupParticipantsDto,
  type GroupParticipantsResponse,
  type ManageParticipantResponse,
  type ManageParticipantResponseDto,
  type GroupInfoFromLinkDto,
  type GroupInfoFromLinkResponse,
  type GroupParticipantRequestListDto,
  type GroupParticipantRequestListResponse,
  type SetGroupPhotoResponse,
  type SetGroupPhotoResponseDto,
  type GetGroupInviteLinkResponse,
  type GetGroupInviteLinkResponseDto,
} from './group.types.js';

export class GroupMapper {
  /////////////////////////////////////////////////////////////////////////////
  // Group Info
  /////////////////////////////////////////////////////////////////////////////
  public toGroupInfoDto(response: GroupInfoResponse): GroupInfoDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        groupId: response.results.JID,
        name: response.results.Name,
        topic: response.results.Topic,
        createdAt: response.results.GroupCreated,
        participantCount: response.results.ParticipantCount,
        isLocked: response.results.IsLocked,
        isAnnounce: response.results.IsAnnounce,
        isEphemeral: response.results.IsEphemeral,
        description: response.results.Topic,
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Create Group
  /////////////////////////////////////////////////////////////////////////////
  public toCreateGroupResponseDto(response: CreateGroupResponse): CreateGroupResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        groupId: response.results.group_id,
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Group Participants
  /////////////////////////////////////////////////////////////////////////////
  public toGroupParticipantsDto(response: GroupParticipantsResponse): GroupParticipantsDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        groupId: response.results.group_id,
        name: response.results.name,
        participants: response.results.participants.map((p) => ({
          jid: p.jid,
          phoneNumber: p.phone_number,
          lid: p.lid,
          displayName: p.display_name,
          isAdmin: p.is_admin,
          isSuperAdmin: p.is_super_admin,
        })),
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Manage Participants
  /////////////////////////////////////////////////////////////////////////////
  public toManageParticipantResponseDto(
    response: ManageParticipantResponse,
  ): ManageParticipantResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: response.results.map((r) => ({
        participant: r.participant,
        status: r.status,
        message: r.message,
      })),
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Group Info From Link
  /////////////////////////////////////////////////////////////////////////////
  public toGroupInfoFromLinkDto(response: GroupInfoFromLinkResponse): GroupInfoFromLinkDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        groupId: response.results.JID,
        name: response.results.Name,
        topic: response.results.Topic,
        createdAt: response.results.GroupCreated,
        participantCount: response.results.ParticipantCount,
        isLocked: response.results.IsLocked,
        isAnnounce: response.results.IsAnnounce,
        isEphemeral: response.results.IsEphemeral,
        description: response.results.Topic,
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Group Participant Requests
  /////////////////////////////////////////////////////////////////////////////
  public toGroupParticipantRequestListDto(
    response: GroupParticipantRequestListResponse,
  ): GroupParticipantRequestListDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        data: response.results.data.map((r) => ({
          jid: r.jid,
          requestedAt: r.requested_at,
        })),
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Set Group Photo
  /////////////////////////////////////////////////////////////////////////////
  public toSetGroupPhotoResponseDto(response: SetGroupPhotoResponse): SetGroupPhotoResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        pictureId: response.results.picture_id,
        message: response.results.message,
      },
    };
  }

  /////////////////////////////////////////////////////////////////////////////
  // Get Group Invite Link
  /////////////////////////////////////////////////////////////////////////////
  public toGetGroupInviteLinkResponseDto(
    response: GetGroupInviteLinkResponse,
  ): GetGroupInviteLinkResponseDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        inviteLink: response.results.invite_link,
        groupId: response.results.group_id,
      },
    };
  }
}
