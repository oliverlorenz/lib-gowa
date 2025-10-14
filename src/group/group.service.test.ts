import { GroupService } from './group.service';
import { GroupApi } from './group.api';
import { GroupMapper } from './group.mapper';
import { mock } from 'jest-mock-extended';
import {
  mockGroupInfoRequest,
  mockGroupInfoResponse,
  mockCreateGroupRequest,
  mockCreateGroupResponse,
  mockGetGroupParticipantsRequest,
  mockGroupParticipantsResponse,
  mockManageParticipantResponse,
  mockExportGroupParticipantsRequest,
  mockJoinGroupWithLinkRequest,
  mockGroupInfoFromLinkResponse,
  mockGetGroupInfoFromLinkRequest,
  mockGroupParticipantRequestListResponse,
  mockGetGroupParticipantRequestsRequest,
  mockApproveOrRejectParticipantRequest,
  mockLeaveGroupRequest,
  mockSetGroupPhotoResponse,
  mockSetGroupNameRequest,
  mockSetGroupLockedRequest,
  mockSetGroupAnnounceRequest,
  mockSetGroupTopicRequest,
  mockGetGroupInviteLinkRequest,
  mockGetGroupInviteLinkResponse,
} from './group.mocks';
import { AxiosInstance } from 'axios';

describe('GowaGroupService', () => {
  let gowaGroupApiMock: jest.Mocked<GroupApi>;
  let mapperMock: jest.Mocked<GroupMapper>;
  let service: GroupService;

  beforeEach(() => {
    gowaGroupApiMock = mock<GroupApi>();
    mapperMock = mock<GroupMapper>();
    service = new GroupService(gowaGroupApiMock, mapperMock);
  });

  describe('getGroupInfo', () => {
    it('returns GroupInfoDto', async () => {
      gowaGroupApiMock.getGroupInfo.mockResolvedValueOnce({ data: mockGroupInfoResponse } as any);
      mapperMock.toGroupInfoDto.mockReturnValueOnce({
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
          description: 'desc',
        },
      });
      const result = await service.getGroupInfo(mockGroupInfoRequest);
      expect(result).toEqual({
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
          description: 'desc',
        },
      });
    });
    it('getGroupInfoOrFail returns GroupInfoDto', async () => {
      gowaGroupApiMock.getGroupInfo.mockResolvedValueOnce({ data: mockGroupInfoResponse } as any);
      mapperMock.toGroupInfoDto.mockReturnValueOnce({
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
          description: 'desc',
        },
      });
      const result = await service.getGroupInfoOrFail(mockGroupInfoRequest);
      expect(result).toEqual({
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
          description: 'desc',
        },
      });
    });
    it('getGroupInfoOrFail throws error if undefined', async () => {
      gowaGroupApiMock.getGroupInfo.mockResolvedValueOnce({} as any);
      mapperMock.toGroupInfoDto.mockReturnValueOnce(undefined as any);
      await expect(service.getGroupInfoOrFail(mockGroupInfoRequest)).rejects.toThrow(
        'Group info not found',
      );
    });
  });
  describe('createGroup', () => {
    it('returns CreateGroupResponseDto', async () => {
      gowaGroupApiMock.createGroup.mockResolvedValueOnce({ data: mockCreateGroupResponse } as any);
      mapperMock.toCreateGroupResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { groupId: 'group1' },
      });
      const result = await service.createGroup(mockCreateGroupRequest);
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { groupId: 'group1' },
      });
    });
    it('createGroupOrFail returns CreateGroupResponseDto', async () => {
      gowaGroupApiMock.createGroup.mockResolvedValueOnce({ data: mockCreateGroupResponse } as any);
      mapperMock.toCreateGroupResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { groupId: 'group1' },
      });
      const result = await service.createGroupOrFail(mockCreateGroupRequest);
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { groupId: 'group1' },
      });
    });
    it('createGroupOrFail throws error if undefined', async () => {
      gowaGroupApiMock.createGroup.mockResolvedValueOnce({} as any);
      mapperMock.toCreateGroupResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.createGroupOrFail(mockCreateGroupRequest)).rejects.toThrow(
        'Create group failed',
      );
    });
  });

  describe('getGroupParticipants', () => {
    it('returns GroupParticipantsDto', async () => {
      gowaGroupApiMock.getGroupParticipants.mockResolvedValueOnce({
        data: mockGroupParticipantsResponse,
      } as any);
      mapperMock.toGroupParticipantsDto.mockReturnValueOnce({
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
      const result = await service.getGroupParticipants(mockGetGroupParticipantsRequest);
      expect(result).toEqual({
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
    it('getGroupParticipantsOrFail returns GroupParticipantsDto', async () => {
      gowaGroupApiMock.getGroupParticipants.mockResolvedValueOnce({
        data: mockGroupParticipantsResponse,
      } as any);
      mapperMock.toGroupParticipantsDto.mockReturnValueOnce({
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
      const result = await service.getGroupParticipantsOrFail(mockGetGroupParticipantsRequest);
      expect(result).toEqual({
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
    it('getGroupParticipantsOrFail throws error if undefined', async () => {
      gowaGroupApiMock.getGroupParticipants.mockResolvedValueOnce({} as any);
      mapperMock.toGroupParticipantsDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.getGroupParticipantsOrFail(mockGetGroupParticipantsRequest),
      ).rejects.toThrow('Group participants not found');
    });
  });

  describe('addParticipantToGroup', () => {
    it('returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.addParticipantToGroup.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'added', message: 'ok' }],
      });
      const result = await service.addParticipantToGroup({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'added', message: 'ok' }],
      });
    });
    it('addParticipantToGroupOrFail returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.addParticipantToGroup.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'added', message: 'ok' }],
      });
      const result = await service.addParticipantToGroupOrFail({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'added', message: 'ok' }],
      });
    });
    it('addParticipantToGroupOrFail throws error if undefined', async () => {
      gowaGroupApiMock.addParticipantToGroup.mockResolvedValueOnce({} as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.addParticipantToGroupOrFail({ groupId: 'group1', participants: ['jid1'] }),
      ).rejects.toThrow('Add participant to group failed');
    });
  });

  describe('exportGroupParticipants', () => {
    it('returns Blob', async () => {
      const blob = new Blob(['test']);
      gowaGroupApiMock.exportGroupParticipants.mockResolvedValueOnce({ data: blob } as any);
      const result = await service.exportGroupParticipants(mockExportGroupParticipantsRequest);
      expect(result).toBe(blob);
    });
    it('exportGroupParticipantsOrFail returns Blob', async () => {
      const blob = new Blob(['test']);
      gowaGroupApiMock.exportGroupParticipants.mockResolvedValueOnce({ data: blob } as any);
      const result = await service.exportGroupParticipantsOrFail(
        mockExportGroupParticipantsRequest,
      );
      expect(result).toBe(blob);
    });
    it('exportGroupParticipantsOrFail throws error if undefined', async () => {
      gowaGroupApiMock.exportGroupParticipants.mockResolvedValueOnce({} as any);
      await expect(
        service.exportGroupParticipantsOrFail(mockExportGroupParticipantsRequest),
      ).rejects.toThrow('Export group participants failed');
    });
  });

  describe('removeParticipantFromGroup', () => {
    it('returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.removeParticipantFromGroup.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'removed', message: 'ok' }],
      });
      const result = await service.removeParticipantFromGroup({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'removed', message: 'ok' }],
      });
    });
    it('removeParticipantFromGroupOrFail returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.removeParticipantFromGroup.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'removed', message: 'ok' }],
      });
      const result = await service.removeParticipantFromGroupOrFail({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'removed', message: 'ok' }],
      });
    });
    it('removeParticipantFromGroupOrFail throws error if undefined', async () => {
      gowaGroupApiMock.removeParticipantFromGroup.mockResolvedValueOnce({} as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.removeParticipantFromGroupOrFail({ groupId: 'group1', participants: ['jid1'] }),
      ).rejects.toThrow('Remove participant from group failed');
    });
  });

  describe('promoteParticipantToAdmin', () => {
    it('returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.promoteParticipantToAdmin.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'promoted', message: 'ok' }],
      });
      const result = await service.promoteParticipantToAdmin({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'promoted', message: 'ok' }],
      });
    });
    it('promoteParticipantToAdminOrFail returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.promoteParticipantToAdmin.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'promoted', message: 'ok' }],
      });
      const result = await service.promoteParticipantToAdminOrFail({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'promoted', message: 'ok' }],
      });
    });
    it('promoteParticipantToAdminOrFail throws error if undefined', async () => {
      gowaGroupApiMock.promoteParticipantToAdmin.mockResolvedValueOnce({} as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.promoteParticipantToAdminOrFail({ groupId: 'group1', participants: ['jid1'] }),
      ).rejects.toThrow('Promote participant to admin failed');
    });
  });

  describe('demoteParticipantToMember', () => {
    it('returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.demoteParticipantToMember.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'demoted', message: 'ok' }],
      });
      const result = await service.demoteParticipantToMember({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'demoted', message: 'ok' }],
      });
    });
    it('demoteParticipantToMemberOrFail returns ManageParticipantResponseDto', async () => {
      gowaGroupApiMock.demoteParticipantToMember.mockResolvedValueOnce({
        data: mockManageParticipantResponse,
      } as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'demoted', message: 'ok' }],
      });
      const result = await service.demoteParticipantToMemberOrFail({
        groupId: 'group1',
        participants: ['jid1'],
      });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: [{ participant: 'jid1', status: 'demoted', message: 'ok' }],
      });
    });
    it('demoteParticipantToMemberOrFail throws error if undefined', async () => {
      gowaGroupApiMock.demoteParticipantToMember.mockResolvedValueOnce({} as any);
      mapperMock.toManageParticipantResponseDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.demoteParticipantToMemberOrFail({ groupId: 'group1', participants: ['jid1'] }),
      ).rejects.toThrow('Demote participant to member failed');
    });
  });

  describe('joinGroupWithLink', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.joinGroupWithLink.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.joinGroupWithLink(mockJoinGroupWithLinkRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('joinGroupWithLinkOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.joinGroupWithLink.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.joinGroupWithLinkOrFail(mockJoinGroupWithLinkRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('joinGroupWithLinkOrFail throws error if undefined', async () => {
      gowaGroupApiMock.joinGroupWithLink.mockResolvedValueOnce({} as any);
      await expect(service.joinGroupWithLinkOrFail(mockJoinGroupWithLinkRequest)).rejects.toThrow(
        'Join group with link failed',
      );
    });
  });

  describe('getGroupInfoFromLink', () => {
    it('returns GroupInfoFromLinkDto', async () => {
      gowaGroupApiMock.getGroupInfoFromLink.mockResolvedValueOnce({
        data: mockGroupInfoFromLinkResponse,
      } as any);
      mapperMock.toGroupInfoFromLinkDto.mockReturnValueOnce({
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
          description: 'desc',
        },
      });
      const result = await service.getGroupInfoFromLink(mockGetGroupInfoFromLinkRequest);
      expect(result).toEqual({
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
          description: 'desc',
        },
      });
    });
    it('getGroupInfoFromLinkOrFail returns GroupInfoFromLinkDto', async () => {
      gowaGroupApiMock.getGroupInfoFromLink.mockResolvedValueOnce({
        data: mockGroupInfoFromLinkResponse,
      } as any);
      mapperMock.toGroupInfoFromLinkDto.mockReturnValueOnce({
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
          description: 'desc',
        },
      });
      const result = await service.getGroupInfoFromLinkOrFail(mockGetGroupInfoFromLinkRequest);
      expect(result).toEqual({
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
          description: 'desc',
        },
      });
    });
    it('getGroupInfoFromLinkOrFail throws error if undefined', async () => {
      gowaGroupApiMock.getGroupInfoFromLink.mockResolvedValueOnce({} as any);
      mapperMock.toGroupInfoFromLinkDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.getGroupInfoFromLinkOrFail(mockGetGroupInfoFromLinkRequest),
      ).rejects.toThrow('Group info from link not found');
    });
  });

  describe('getGroupParticipantRequests', () => {
    it('returns GroupParticipantRequestListDto', async () => {
      gowaGroupApiMock.getGroupParticipantRequests.mockResolvedValueOnce({
        data: mockGroupParticipantRequestListResponse,
      } as any);
      mapperMock.toGroupParticipantRequestListDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { data: [{ jid: 'jid1', requestedAt: '2025-10-14T00:00:00Z' }] },
      });
      const result = await service.getGroupParticipantRequests(
        mockGetGroupParticipantRequestsRequest,
      );
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { data: [{ jid: 'jid1', requestedAt: '2025-10-14T00:00:00Z' }] },
      });
    });
    it('getGroupParticipantRequestsOrFail returns GroupParticipantRequestListDto', async () => {
      gowaGroupApiMock.getGroupParticipantRequests.mockResolvedValueOnce({
        data: mockGroupParticipantRequestListResponse,
      } as any);
      mapperMock.toGroupParticipantRequestListDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { data: [{ jid: 'jid1', requestedAt: '2025-10-14T00:00:00Z' }] },
      });
      const result = await service.getGroupParticipantRequestsOrFail(
        mockGetGroupParticipantRequestsRequest,
      );
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { data: [{ jid: 'jid1', requestedAt: '2025-10-14T00:00:00Z' }] },
      });
    });
    it('getGroupParticipantRequestsOrFail throws error if undefined', async () => {
      gowaGroupApiMock.getGroupParticipantRequests.mockResolvedValueOnce({} as any);
      mapperMock.toGroupParticipantRequestListDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.getGroupParticipantRequestsOrFail(mockGetGroupParticipantRequestsRequest),
      ).rejects.toThrow('Group participant requests not found');
    });
  });

  describe('approveGroupParticipantRequest', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.approveGroupParticipantRequest.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.approveGroupParticipantRequest(
        mockApproveOrRejectParticipantRequest,
      );
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('approveGroupParticipantRequestOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.approveGroupParticipantRequest.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.approveGroupParticipantRequestOrFail(
        mockApproveOrRejectParticipantRequest,
      );
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('approveGroupParticipantRequestOrFail throws error if undefined', async () => {
      gowaGroupApiMock.approveGroupParticipantRequest.mockResolvedValueOnce({} as any);
      await expect(
        service.approveGroupParticipantRequestOrFail(mockApproveOrRejectParticipantRequest),
      ).rejects.toThrow('Approve group participant request failed');
    });
  });

  describe('rejectGroupParticipantRequest', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.rejectGroupParticipantRequest.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.rejectGroupParticipantRequest(
        mockApproveOrRejectParticipantRequest,
      );
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('rejectGroupParticipantRequestOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.rejectGroupParticipantRequest.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.rejectGroupParticipantRequestOrFail(
        mockApproveOrRejectParticipantRequest,
      );
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('rejectGroupParticipantRequestOrFail throws error if undefined', async () => {
      gowaGroupApiMock.rejectGroupParticipantRequest.mockResolvedValueOnce({} as any);
      await expect(
        service.rejectGroupParticipantRequestOrFail(mockApproveOrRejectParticipantRequest),
      ).rejects.toThrow('Reject group participant request failed');
    });
  });

  describe('leaveGroup', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.leaveGroup.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.leaveGroup(mockLeaveGroupRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('leaveGroupOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.leaveGroup.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.leaveGroupOrFail(mockLeaveGroupRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('leaveGroupOrFail throws error if undefined', async () => {
      gowaGroupApiMock.leaveGroup.mockResolvedValueOnce({} as any);
      await expect(service.leaveGroupOrFail(mockLeaveGroupRequest)).rejects.toThrow(
        'Leave group failed',
      );
    });
  });

  describe('setGroupPhoto', () => {
    it('returns SetGroupPhotoResponseDto', async () => {
      gowaGroupApiMock.setGroupPhoto.mockResolvedValueOnce({
        data: mockSetGroupPhotoResponse,
      } as any);
      mapperMock.toSetGroupPhotoResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { pictureId: 'pic1', message: 'ok' },
      });
      const result = await service.setGroupPhoto({ groupId: 'group1', photo: undefined });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { pictureId: 'pic1', message: 'ok' },
      });
    });
    it('appends photo to FormData if provided', async () => {
      const photoBlob = new Blob(['dummy'], { type: 'image/png' });
      let capturedFormData: FormData | undefined;
      gowaGroupApiMock.setGroupPhoto.mockImplementation((formData: FormData) => {
        capturedFormData = formData;
        return Promise.resolve({ data: mockSetGroupPhotoResponse } as any);
      });
      mapperMock.toSetGroupPhotoResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { pictureId: 'pic1', message: 'ok' },
      });
      await service.setGroupPhoto({ groupId: 'group1', photo: photoBlob });
      expect(capturedFormData).toBeDefined();
      if (capturedFormData) {
        const file = capturedFormData.get('photo');
        if (file instanceof File) {
          expect(file.size).toBe(photoBlob.size);
          expect(file.type).toBe(photoBlob.type);
          const fileContent = await file.text();
          const blobContent = await photoBlob.text();
          expect(fileContent).toBe(blobContent);
        } else {
          throw new Error('FormData photo is not a File');
        }
      }
    });
    it('setGroupPhotoOrFail returns SetGroupPhotoResponseDto', async () => {
      gowaGroupApiMock.setGroupPhoto.mockResolvedValueOnce({
        data: mockSetGroupPhotoResponse,
      } as any);
      mapperMock.toSetGroupPhotoResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { pictureId: 'pic1', message: 'ok' },
      });
      const result = await service.setGroupPhotoOrFail({ groupId: 'group1', photo: undefined });
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { pictureId: 'pic1', message: 'ok' },
      });
    });
    it('setGroupPhotoOrFail throws error if undefined', async () => {
      gowaGroupApiMock.setGroupPhoto.mockResolvedValueOnce({} as any);
      mapperMock.toSetGroupPhotoResponseDto.mockReturnValueOnce(undefined as any);
      await expect(
        service.setGroupPhotoOrFail({ groupId: 'group1', photo: undefined }),
      ).rejects.toThrow('Set group photo failed');
    });
  });

  describe('setGroupName', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupName.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupName(mockSetGroupNameRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupNameOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupName.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupNameOrFail(mockSetGroupNameRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupNameOrFail throws error if undefined', async () => {
      gowaGroupApiMock.setGroupName.mockResolvedValueOnce({} as any);
      await expect(service.setGroupNameOrFail(mockSetGroupNameRequest)).rejects.toThrow(
        'Set group name failed',
      );
    });
  });

  describe('setGroupLocked', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupLocked.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupLocked(mockSetGroupLockedRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupLockedOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupLocked.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupLockedOrFail(mockSetGroupLockedRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupLockedOrFail throws error if undefined', async () => {
      gowaGroupApiMock.setGroupLocked.mockResolvedValueOnce({} as any);
      await expect(service.setGroupLockedOrFail(mockSetGroupLockedRequest)).rejects.toThrow(
        'Set group locked failed',
      );
    });
  });

  describe('setGroupAnnounce', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupAnnounce.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupAnnounce(mockSetGroupAnnounceRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupAnnounceOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupAnnounce.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupAnnounceOrFail(mockSetGroupAnnounceRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupAnnounceOrFail throws error if undefined', async () => {
      gowaGroupApiMock.setGroupAnnounce.mockResolvedValueOnce({} as any);
      await expect(service.setGroupAnnounceOrFail(mockSetGroupAnnounceRequest)).rejects.toThrow(
        'Set group announce failed',
      );
    });
  });

  describe('setGroupTopic', () => {
    it('returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupTopic.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupTopic(mockSetGroupTopicRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupTopicOrFail returns GenericResponseDto', async () => {
      gowaGroupApiMock.setGroupTopic.mockResolvedValueOnce({
        data: { code: '200', message: 'ok' },
      } as any);
      const result = await service.setGroupTopicOrFail(mockSetGroupTopicRequest);
      expect(result).toEqual({ code: '200', message: 'ok' });
    });
    it('setGroupTopicOrFail throws error if undefined', async () => {
      gowaGroupApiMock.setGroupTopic.mockResolvedValueOnce({} as any);
      await expect(service.setGroupTopicOrFail(mockSetGroupTopicRequest)).rejects.toThrow(
        'Set group topic failed',
      );
    });
  });

  describe('getGroupInviteLink', () => {
    it('returns GetGroupInviteLinkResponseDto', async () => {
      gowaGroupApiMock.getGroupInviteLink.mockResolvedValueOnce({
        data: mockGetGroupInviteLinkResponse,
      } as any);
      mapperMock.toGetGroupInviteLinkResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { inviteLink: 'link', groupId: 'group1' },
      });
      const result = await service.getGroupInviteLink(mockGetGroupInviteLinkRequest);
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { inviteLink: 'link', groupId: 'group1' },
      });
    });
    it('getGroupInviteLinkOrFail returns GetGroupInviteLinkResponseDto', async () => {
      gowaGroupApiMock.getGroupInviteLink.mockResolvedValueOnce({
        data: mockGetGroupInviteLinkResponse,
      } as any);
      mapperMock.toGetGroupInviteLinkResponseDto.mockReturnValueOnce({
        code: '200',
        message: 'ok',
        results: { inviteLink: 'link', groupId: 'group1' },
      });
      const result = await service.getGroupInviteLinkOrFail(mockGetGroupInviteLinkRequest);
      expect(result).toEqual({
        code: '200',
        message: 'ok',
        results: { inviteLink: 'link', groupId: 'group1' },
      });
    });
    it('getGroupInviteLinkOrFail throws error if undefined', async () => {
      gowaGroupApiMock.getGroupInviteLink.mockResolvedValueOnce({} as any);
      mapperMock.toGetGroupInviteLinkResponseDto.mockReturnValueOnce(undefined as any);
      await expect(service.getGroupInviteLinkOrFail(mockGetGroupInviteLinkRequest)).rejects.toThrow(
        'Get group invite link failed',
      );
    });
  });

  describe('createInstance', () => {
    it('creates an GroupService instance with provided AxiosInstance', () => {
      const axiosMock = mock<AxiosInstance>();
      const serviceInstance = GroupService.createInstance(axiosMock);
      expect(serviceInstance).toBeInstanceOf(GroupService);
    });
  });
});
