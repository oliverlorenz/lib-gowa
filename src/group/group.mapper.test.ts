import { beforeEach, describe, expect, it } from 'vitest';
import { GroupMapper } from './group.mapper.js';
import {
  mockGroupInfoResponse,
  mockCreateGroupResponse,
  mockGroupParticipantsResponse,
  mockManageParticipantResponse,
  mockGroupInfoFromLinkResponse,
  mockGroupParticipantRequestListResponse,
  mockSetGroupPhotoResponse,
  mockGetGroupInviteLinkResponse,
} from './group.mocks.js';

describe('GroupMapper', () => {
  let mapper: GroupMapper;

  beforeEach(() => {
    mapper = new GroupMapper();
  });

  it('maps GroupInfoResponse to GroupInfoDto', () => {
    const dto = mapper.toGroupInfoDto(mockGroupInfoResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        groupId: 'group1',
        name: 'Group 1',
        topic: 'Topic',
        createdAt: '2025-10-14T00:00:00Z',
        participantCount: 1,
        isLocked: false,
        isAnnounce: false,
        isEphemeral: false,
        description: 'Topic',
      },
    });
  });

  it('maps CreateGroupResponse to CreateGroupResponseDto', () => {
    const dto = mapper.toCreateGroupResponseDto(mockCreateGroupResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: { groupId: 'group1' },
    });
  });

  it('maps GroupParticipantsResponse to GroupParticipantsDto', () => {
    const dto = mapper.toGroupParticipantsDto(mockGroupParticipantsResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        groupId: 'group1',
        name: 'Group 1',
        participants: [
          {
            jid: 'jid1',
            phoneNumber: '123',
            lid: null,
            displayName: null,
            isAdmin: true,
            isSuperAdmin: false,
          },
        ],
      },
    });
  });

  it('maps ManageParticipantResponse to ManageParticipantResponseDto', () => {
    const dto = mapper.toManageParticipantResponseDto(mockManageParticipantResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: [
        {
          participant: 'jid1',
          status: 'added',
          message: 'ok',
        },
      ],
    });
  });

  it('maps GroupInfoFromLinkResponse to GroupInfoFromLinkDto', () => {
    const dto = mapper.toGroupInfoFromLinkDto(mockGroupInfoFromLinkResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        groupId: 'group1',
        name: 'Group 1',
        topic: 'Topic',
        createdAt: '2025-10-14T00:00:00Z',
        participantCount: 1,
        isLocked: false,
        isAnnounce: false,
        isEphemeral: false,
        description: 'Topic',
      },
    });
  });

  it('maps GroupParticipantRequestListResponse to GroupParticipantRequestListDto', () => {
    const dto = mapper.toGroupParticipantRequestListDto(mockGroupParticipantRequestListResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: {
        data: [{ jid: 'jid1', requestedAt: '2025-10-14T00:00:00Z' }],
      },
    });
  });

  it('maps SetGroupPhotoResponse to SetGroupPhotoResponseDto', () => {
    const dto = mapper.toSetGroupPhotoResponseDto(mockSetGroupPhotoResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: { pictureId: 'pic1', message: 'ok' },
    });
  });

  it('maps GetGroupInviteLinkResponse to GetGroupInviteLinkResponseDto', () => {
    const dto = mapper.toGetGroupInviteLinkResponseDto(mockGetGroupInviteLinkResponse);
    expect(dto).toEqual({
      code: '200',
      message: 'ok',
      results: { inviteLink: 'link', groupId: 'group1' },
    });
  });
});
