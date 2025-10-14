import {
  GroupInfoDto,
  GroupInfoResponse,
  CreateGroupResponse,
  CreateGroupResponseDto,
  GroupParticipantsDto,
  GroupParticipantsResponse,
  ManageParticipantResponse,
  ManageParticipantResponseDto,
  GroupInfoFromLinkDto,
  GroupInfoFromLinkResponse,
  GroupParticipantRequestListDto,
  GroupParticipantRequestListResponse,
  SetGroupPhotoResponse,
  SetGroupPhotoResponseDto,
  GetGroupInviteLinkResponse,
  GetGroupInviteLinkResponseDto,
} from './group.types';

export class GroupMapper {
  /////////////////////////////////////////////////////////////////////////////
  // Group Info
  /////////////////////////////////////////////////////////////////////////////
  public toGroupInfoDto(response: GroupInfoResponse): GroupInfoDto {
    return {
      code: response.code,
      message: response.message,
      results: {
        groupId: response.results.group_id,
        name: response.results.name,
        topic: response.results.topic,
        createdAt: response.results.created_at,
        participantCount: response.results.participant_count,
        isLocked: response.results.is_locked,
        isAnnounce: response.results.is_announce,
        isEphemeral: response.results.is_ephemeral,
        description: response.results.description,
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
        groupId: response.results.group_id,
        name: response.results.name,
        topic: response.results.topic,
        createdAt: response.results.created_at,
        participantCount: response.results.participant_count,
        isLocked: response.results.is_locked,
        isAnnounce: response.results.is_announce,
        isEphemeral: response.results.is_ephemeral,
        description: response.results.description,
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
