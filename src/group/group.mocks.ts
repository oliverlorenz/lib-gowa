import {
  type GroupInfoRequest,
  type GroupInfoResponse,
  type CreateGroupRequest,
  type CreateGroupResponse,
  type GetGroupParticipantsRequest,
  type GroupParticipantsResponse,
  type ManageParticipantResponse,
  type ExportGroupParticipantsRequest,
  type JoinGroupWithLinkRequest,
  type GetGroupInfoFromLinkRequest,
  type GroupInfoFromLinkResponse,
  type GetGroupParticipantRequestsRequest,
  type GroupParticipantRequestListResponse,
  type ApproveOrRejectParticipantRequest,
  type LeaveGroupRequest,
  type SetGroupPhotoResponse,
  type SetGroupNameRequest,
  type SetGroupLockedRequest,
  type SetGroupAnnounceRequest,
  type SetGroupTopicRequest,
  type GetGroupInviteLinkRequest,
  type GetGroupInviteLinkResponse,
} from './group.types.js';

export const mockGroupInfoRequest: GroupInfoRequest = {
  group_id: 'group1',
};

export const mockGroupInfoResponse: GroupInfoResponse = {
  code: '200',
  message: 'ok',
  results: {
    JID: 'group1',
    Name: 'Group 1',
    Topic: 'Topic',
    GroupCreated: '2025-10-14T00:00:00Z',
    ParticipantCount: 1,
    IsLocked: false,
    IsAnnounce: false,
    IsEphemeral: false,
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
    JID: 'group1',
    Name: 'Group 1',
    Topic: 'Topic',
    GroupCreated: '2025-10-14T00:00:00Z',
    ParticipantCount: 1,
    IsLocked: false,
    IsAnnounce: false,
    IsEphemeral: false,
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
