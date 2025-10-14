import {
  GroupInfoRequest,
  GroupInfoResponse,
  CreateGroupRequest,
  CreateGroupResponse,
  GetGroupParticipantsRequest,
  GroupParticipantsResponse,
  ManageParticipantRequest,
  ManageParticipantResponse,
  ExportGroupParticipantsRequest,
  JoinGroupWithLinkRequest,
  GetGroupInfoFromLinkRequest,
  GroupInfoFromLinkResponse,
  GetGroupParticipantRequestsRequest,
  GroupParticipantRequestListResponse,
  ApproveOrRejectParticipantRequest,
  LeaveGroupRequest,
  SetGroupPhotoRequest,
  SetGroupPhotoResponse,
  SetGroupNameRequest,
  SetGroupLockedRequest,
  SetGroupAnnounceRequest,
  SetGroupTopicRequest,
  GetGroupInviteLinkRequest,
  GetGroupInviteLinkResponse,
} from './group.types';

export const mockGroupInfoRequest: GroupInfoRequest = {
  group_id: 'group1',
};

export const mockGroupInfoResponse: GroupInfoResponse = {
  code: '200',
  message: 'ok',
  results: {
    group_id: 'group1',
    name: 'Group 1',
    topic: 'Topic',
    created_at: '2025-10-14T00:00:00Z',
    participant_count: 1,
    is_locked: false,
    is_announce: false,
    is_ephemeral: false,
    description: 'desc',
  },
};

export const mockCreateGroupRequest: CreateGroupRequest = {
  title: 'Group 1',
  participants: ['jid1'],
};

export const mockCreateGroupResponse: CreateGroupResponse = {
  code: '200',
  message: 'ok',
  results: { group_id: 'group1' },
};

export const mockGetGroupParticipantsRequest: GetGroupParticipantsRequest = {
  group_id: 'group1',
};

export const mockGroupParticipantsResponse: GroupParticipantsResponse = {
  code: '200',
  message: 'ok',
  results: {
    group_id: 'group1',
    name: 'Group 1',
    participants: [
      {
        jid: 'jid1',
        phone_number: '123',
        lid: null,
        display_name: null,
        is_admin: true,
        is_super_admin: false,
      },
    ],
  },
};

export const mockManageParticipantRequest: ManageParticipantRequest = {
  group_id: 'group1',
  participants: ['jid1'],
};

export const mockManageParticipantResponse: ManageParticipantResponse = {
  code: '200',
  message: 'ok',
  results: [
    {
      participant: 'jid1',
      status: 'added',
      message: 'ok',
    },
  ],
};

export const mockExportGroupParticipantsRequest: ExportGroupParticipantsRequest = {
  group_id: 'group1',
};

export const mockJoinGroupWithLinkRequest: JoinGroupWithLinkRequest = {
  link: 'link1',
};

export const mockGetGroupInfoFromLinkRequest: GetGroupInfoFromLinkRequest = {
  link: 'link1',
};

export const mockGroupInfoFromLinkResponse: GroupInfoFromLinkResponse = {
  code: '200',
  message: 'ok',
  results: {
    group_id: 'group1',
    name: 'Group 1',
    topic: 'Topic',
    created_at: '2025-10-14T00:00:00Z',
    participant_count: 1,
    is_locked: false,
    is_announce: false,
    is_ephemeral: false,
    description: 'desc',
  },
};

export const mockGetGroupParticipantRequestsRequest: GetGroupParticipantRequestsRequest = {
  group_id: 'group1',
};

export const mockGroupParticipantRequestListResponse: GroupParticipantRequestListResponse = {
  code: '200',
  message: 'ok',
  results: {
    data: [{ jid: 'jid1', requested_at: '2025-10-14T00:00:00Z' }],
  },
};

export const mockApproveOrRejectParticipantRequest: ApproveOrRejectParticipantRequest = {
  group_id: 'group1',
  participants: ['jid1'],
};

export const mockLeaveGroupRequest: LeaveGroupRequest = {
  group_id: 'group1',
};

export const mockSetGroupPhotoRequest: SetGroupPhotoRequest = {
  group_id: 'group1',
  photo: undefined,
};

export const mockSetGroupPhotoResponse: SetGroupPhotoResponse = {
  code: '200',
  message: 'ok',
  results: { picture_id: 'pic1', message: 'ok' },
};

export const mockSetGroupNameRequest: SetGroupNameRequest = {
  group_id: 'group1',
  name: 'New Name',
};

export const mockSetGroupLockedRequest: SetGroupLockedRequest = {
  group_id: 'group1',
  locked: true,
};

export const mockSetGroupAnnounceRequest: SetGroupAnnounceRequest = {
  group_id: 'group1',
  announce: true,
};

export const mockSetGroupTopicRequest: SetGroupTopicRequest = {
  group_id: 'group1',
  topic: 'New Topic',
};

export const mockGetGroupInviteLinkRequest: GetGroupInviteLinkRequest = {
  group_id: 'group1',
};

export const mockGetGroupInviteLinkResponse: GetGroupInviteLinkResponse = {
  code: '200',
  message: 'ok',
  results: { invite_link: 'link', group_id: 'group1' },
};
