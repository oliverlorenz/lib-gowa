import { CamelCasedPropertiesDeep } from 'type-fest';

////////////////////////////////////////////////////////////////////////////////
// Group Domain Types & DTOs
////////////////////////////////////////////////////////////////////////////////

// --- Group Info ---
export type GroupInfoRequest = {
  group_id: string;
};

export type GroupInfoResults = {
  group_id: string;
  name: string;
  topic?: string;
  created_at: string;
  participant_count: number;
  is_locked: boolean;
  is_announce: boolean;
  is_ephemeral: boolean;
  description?: string;
};

export type GroupInfoResponse = {
  code: string;
  message: string;
  results: GroupInfoResults;
};

export type GroupInfoDto = CamelCasedPropertiesDeep<GroupInfoResponse>;

// --- Create Group ---
export type CreateGroupRequest = {
  title: string;
  participants: string[];
};

export type CreateGroupResults = {
  group_id: string;
};

export type CreateGroupResponse = {
  code: string;
  message: string;
  results: CreateGroupResults;
};

export type CreateGroupDto = CamelCasedPropertiesDeep<CreateGroupRequest>;
export type CreateGroupResponseDto = CamelCasedPropertiesDeep<CreateGroupResponse>;

// --- Group Participants ---
export type GetGroupParticipantsRequest = {
  group_id: string;
};

export type GroupParticipantItem = {
  jid: string;
  phone_number: string;
  lid?: string | null;
  display_name?: string | null;
  is_admin: boolean;
  is_super_admin: boolean;
};

export type GroupParticipantsResult = {
  group_id: string;
  name: string;
  participants: GroupParticipantItem[];
};

export type GroupParticipantsResponse = {
  code: string;
  message: string;
  results: GroupParticipantsResult;
};

export type GroupParticipantsDto = CamelCasedPropertiesDeep<GroupParticipantsResponse>;

// --- Manage Participants ---
export type ManageParticipantRequest = {
  group_id: string;
  participants: string[];
};

export type ManageParticipantResult = {
  participant: string;
  status: string;
  message: string;
};

export type ManageParticipantResponse = {
  code: string;
  message: string;
  results: ManageParticipantResult[];
};

export type ManageParticipantDto = CamelCasedPropertiesDeep<ManageParticipantRequest>;
export type ManageParticipantResponseDto = CamelCasedPropertiesDeep<ManageParticipantResponse>;

// --- Export Participants ---
export type ExportGroupParticipantsRequest = {
  group_id: string;
};

// --- Join Group With Link ---
export type JoinGroupWithLinkRequest = {
  link: string;
};

export type GroupGenericResponse = {
  code: string;
  message: string;
  results: string | null;
};

export type GenericResponseDto = CamelCasedPropertiesDeep<GroupGenericResponse>;

// --- Group Info From Link ---
export type GetGroupInfoFromLinkRequest = {
  link: string;
};

export type GroupInfoFromLinkResults = {
  group_id: string;
  name: string;
  topic?: string;
  created_at: string;
  participant_count: number;
  is_locked: boolean;
  is_announce: boolean;
  is_ephemeral: boolean;
  description?: string;
};

export type GroupInfoFromLinkResponse = {
  code: string;
  message: string;
  results: GroupInfoFromLinkResults;
};

export type GroupInfoFromLinkDto = CamelCasedPropertiesDeep<GroupInfoFromLinkResponse>;

// --- Participant Requests ---
export type GetGroupParticipantRequestsRequest = {
  group_id: string;
};

export type GroupParticipantRequestItem = {
  jid: string;
  requested_at: string;
};

export type GroupParticipantRequestListResults = {
  data: GroupParticipantRequestItem[];
};

export type GroupParticipantRequestListResponse = {
  code: string;
  message: string;
  results: GroupParticipantRequestListResults;
};

export type GroupParticipantRequestListDto =
  CamelCasedPropertiesDeep<GroupParticipantRequestListResponse>;

// --- Approve/Reject Participant Requests ---
export type ApproveOrRejectParticipantRequest = {
  group_id: string;
  participants: string[];
};

// --- Leave Group ---
export type LeaveGroupRequest = {
  group_id: string;
};

// --- Set Group Photo ---
export type SetGroupPhotoRequest = {
  group_id: string;
  photo?: Blob;
};

export type SetGroupPhotoResults = {
  picture_id: string;
  message: string;
};

export type SetGroupPhotoResponse = {
  code: string;
  message: string;
  results: SetGroupPhotoResults;
};

export type SetGroupPhotoDto = CamelCasedPropertiesDeep<SetGroupPhotoRequest>;
export type SetGroupPhotoResponseDto = CamelCasedPropertiesDeep<SetGroupPhotoResponse>;

// --- Set Group Name ---
export type SetGroupNameRequest = {
  group_id: string;
  name: string;
};

// --- Set Group Locked ---
export type SetGroupLockedRequest = {
  group_id: string;
  locked: boolean;
};

// --- Set Group Announce ---
export type SetGroupAnnounceRequest = {
  group_id: string;
  announce: boolean;
};

// --- Set Group Topic ---
export type SetGroupTopicRequest = {
  group_id: string;
  topic?: string;
};

// --- Get Group Invite Link ---
export type GetGroupInviteLinkRequest = {
  group_id: string;
  reset?: boolean;
};

export type GetGroupInviteLinkResults = {
  invite_link: string;
  group_id: string;
};

export type GetGroupInviteLinkResponse = {
  code: string;
  message: string;
  results: GetGroupInviteLinkResults;
};

export type GetGroupInviteLinkResponseDto = CamelCasedPropertiesDeep<GetGroupInviteLinkResponse>;
