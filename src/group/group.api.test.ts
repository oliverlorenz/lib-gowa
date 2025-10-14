import { GowaGroupApi } from './group.api';
import { Axios } from 'axios';
import { mock } from 'jest-mock-extended';
import {
  mockGroupInfoRequest,
  mockGroupInfoResponse,
  mockCreateGroupRequest,
  mockCreateGroupResponse,
  mockGetGroupParticipantsRequest,
  mockGroupParticipantsResponse,
  mockManageParticipantRequest,
  mockManageParticipantResponse,
  mockExportGroupParticipantsRequest,
  mockJoinGroupWithLinkRequest,
  mockGetGroupInfoFromLinkRequest,
  mockGroupInfoFromLinkResponse,
  mockGetGroupParticipantRequestsRequest,
  mockGroupParticipantRequestListResponse,
  mockApproveOrRejectParticipantRequest,
  mockLeaveGroupRequest,
  mockSetGroupPhotoRequest,
  mockSetGroupPhotoResponse,
  mockSetGroupNameRequest,
  mockSetGroupLockedRequest,
  mockSetGroupAnnounceRequest,
  mockSetGroupTopicRequest,
  mockGetGroupInviteLinkRequest,
  mockGetGroupInviteLinkResponse,
} from './group.mocks';

describe('GowaGroupApi', () => {
  let axiosMock: jest.Mocked<Axios>;
  let gowaGroupApi: GowaGroupApi;

  beforeEach(() => {
    axiosMock = mock<Axios>();
    gowaGroupApi = new GowaGroupApi(axiosMock);
  });

  it('should call /group/info and return response', async () => {
    const params = mockGroupInfoRequest;
    const mockResponse = { data: mockGroupInfoResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.getGroupInfo(params);
    expect(axiosMock.get).toHaveBeenCalledWith('/group/info', { params });
    expect(response).toEqual(mockResponse);
  });

  it('should call /group and return response', async () => {
    const payload = mockCreateGroupRequest;
    const mockResponse = { data: mockCreateGroupResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.createGroup(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participants and return response', async () => {
    const params = mockGetGroupParticipantsRequest;
    const mockResponse = { data: mockGroupParticipantsResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.getGroupParticipants(params);
    expect(axiosMock.get).toHaveBeenCalledWith('/group/participants', { params });
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participants (add) and return response', async () => {
    const payload = mockManageParticipantRequest;
    const mockResponse = { data: mockManageParticipantResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.addParticipantToGroup(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/participants', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participants/export and return blob', async () => {
    const params = mockExportGroupParticipantsRequest;
    const mockResponse = { data: new Blob() };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.exportGroupParticipants(params);
    expect(axiosMock.get).toHaveBeenCalledWith('/group/participants/export', {
      params,
      responseType: 'blob',
    });
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participants/remove and return response', async () => {
    const payload = mockManageParticipantRequest;
    const mockResponse = { data: mockManageParticipantResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.removeParticipantFromGroup(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/participants/remove', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participants/promote and return response', async () => {
    const payload = mockManageParticipantRequest;
    const mockResponse = { data: mockManageParticipantResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.promoteParticipantToAdmin(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/participants/promote', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participants/demote and return response', async () => {
    const payload = mockManageParticipantRequest;
    const mockResponse = { data: mockManageParticipantResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.demoteParticipantToMember(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/participants/demote', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/join-with-link and return response', async () => {
    const payload = mockJoinGroupWithLinkRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.joinGroupWithLink(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/join-with-link', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/info-from-link and return response', async () => {
    const params = mockGetGroupInfoFromLinkRequest;
    const mockResponse = { data: mockGroupInfoFromLinkResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.getGroupInfoFromLink(params);
    expect(axiosMock.get).toHaveBeenCalledWith('/group/info-from-link', { params });
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participant-requests and return response', async () => {
    const params = mockGetGroupParticipantRequestsRequest;
    const mockResponse = { data: mockGroupParticipantRequestListResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.getGroupParticipantRequests(params);
    expect(axiosMock.get).toHaveBeenCalledWith('/group/participant-requests', { params });
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participant-requests/approve and return response', async () => {
    const payload = mockApproveOrRejectParticipantRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.approveGroupParticipantRequest(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/participant-requests/approve', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/participant-requests/reject and return response', async () => {
    const payload = mockApproveOrRejectParticipantRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.rejectGroupParticipantRequest(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/participant-requests/reject', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/leave and return response', async () => {
    const payload = mockLeaveGroupRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.leaveGroup(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/leave', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/name and return response', async () => {
    const payload = mockSetGroupNameRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.setGroupName(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/name', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/locked and return response', async () => {
    const payload = mockSetGroupLockedRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.setGroupLocked(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/locked', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/announce and return response', async () => {
    const payload = mockSetGroupAnnounceRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.setGroupAnnounce(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/announce', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/topic and return response', async () => {
    const payload = mockSetGroupTopicRequest;
    const mockResponse = { data: { code: '200', message: 'ok', results: null } };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.setGroupTopic(payload);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/topic', payload);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/photo and return response', async () => {
    // Prepare FormData mock
    const formData = new FormData();
    formData.append('group_id', mockSetGroupPhotoRequest.group_id);
    // Simulate photo file
    const photoBlob = new Blob(['dummy'], { type: 'image/png' });
    formData.append('photo', photoBlob);
    const mockResponse = { data: mockSetGroupPhotoResponse };
    axiosMock.post.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.setGroupPhoto(formData);
    expect(axiosMock.post).toHaveBeenCalledWith('/group/photo', formData);
    expect(response).toEqual(mockResponse);
  });

  it('should call /group/invite-link and return response', async () => {
    const params = mockGetGroupInviteLinkRequest;
    const mockResponse = { data: mockGetGroupInviteLinkResponse };
    axiosMock.get.mockResolvedValueOnce(mockResponse);
    const response = await gowaGroupApi.getGroupInviteLink(params);
    expect(axiosMock.get).toHaveBeenCalledWith('/group/invite-link', { params });
    expect(response).toEqual(mockResponse);
  });
});
