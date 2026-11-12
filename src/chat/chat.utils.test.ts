import { beforeEach, describe, expect, it, type Mocked } from 'vitest';
import { mock } from 'vitest-mock-extended';
import { GroupService } from '../group/index.js';
import { ChatService } from './chat.service.js';
import { ChatListResponseDto } from './chat.types.js';
import { getChatName, getChatNameOrFail, isDirectChat, isGroupChat } from './chat.utils.js';
import { GroupInfoDto } from '../group/index.js';

describe('isGroupChat', () => {
  it('returns true for a group JID', () => {
    expect(isGroupChat('120363000000000000@g.us')).toBe(true);
  });

  it('returns false for a direct chat JID', () => {
    expect(isGroupChat('491234567890@s.whatsapp.net')).toBe(false);
  });
});

describe('isDirectChat', () => {
  it('returns true for a direct chat JID', () => {
    expect(isDirectChat('491234567890@s.whatsapp.net')).toBe(true);
  });

  it('returns false for a group JID', () => {
    expect(isDirectChat('120363000000000000@g.us')).toBe(false);
  });
});

describe('getChatName', () => {
  let chatServiceMock: Mocked<ChatService>;
  let groupServiceMock: Mocked<GroupService>;

  const GROUP_JID = '120363000000000000@g.us';
  const DIRECT_JID = '491234567890@s.whatsapp.net';

  const mockGroupInfoDto: GroupInfoDto = {
    code: '200',
    message: 'ok',
    results: {
      groupId: GROUP_JID,
      name: 'Test Group',
      createdAt: '2025-01-01T00:00:00Z',
      participantCount: 5,
      isLocked: false,
      isAnnounce: false,
      isEphemeral: false,
    },
  };

  const mockChatListDto: ChatListResponseDto = {
    code: '200',
    message: 'ok',
    results: {
      data: [
        {
          jid: DIRECT_JID,
          name: 'John Doe',
          lastMessageTime: '2025-01-01T00:00:00Z',
          ephemeralExpiration: 0,
          createdAt: '2025-01-01T00:00:00Z',
          updatedAt: '2025-01-01T00:00:00Z',
        },
      ],
      pagination: { limit: 100, offset: 0, total: 1 },
    },
  };

  beforeEach(() => {
    chatServiceMock = mock<ChatService>();
    groupServiceMock = mock<GroupService>();
  });

  it('returns group name for a group JID', async () => {
    groupServiceMock.getGroupInfo.mockResolvedValue(mockGroupInfoDto);
    expect(await getChatName(GROUP_JID, chatServiceMock, groupServiceMock)).toBe('Test Group');
    expect(groupServiceMock.getGroupInfo).toHaveBeenCalledWith({ group_id: GROUP_JID });
    expect(chatServiceMock.listChats).not.toHaveBeenCalled();
  });

  it('returns undefined when group info is not found', async () => {
    groupServiceMock.getGroupInfo.mockResolvedValue(undefined);
    expect(await getChatName(GROUP_JID, chatServiceMock, groupServiceMock)).toBeUndefined();
  });

  it('returns chat name for a direct chat JID', async () => {
    chatServiceMock.listChats.mockResolvedValue(mockChatListDto);
    expect(await getChatName(DIRECT_JID, chatServiceMock, groupServiceMock)).toBe('John Doe');
    expect(chatServiceMock.listChats).toHaveBeenCalled();
    expect(groupServiceMock.getGroupInfo).not.toHaveBeenCalled();
  });

  it('returns undefined when direct chat is not in the list', async () => {
    chatServiceMock.listChats.mockResolvedValue({
      ...mockChatListDto,
      results: { ...mockChatListDto.results, data: [] },
    });
    expect(await getChatName(DIRECT_JID, chatServiceMock, groupServiceMock)).toBeUndefined();
  });

  it('returns undefined for an unknown JID format', async () => {
    expect(
      await getChatName('unknown@unknown.com', chatServiceMock, groupServiceMock),
    ).toBeUndefined();
    expect(chatServiceMock.listChats).not.toHaveBeenCalled();
    expect(groupServiceMock.getGroupInfo).not.toHaveBeenCalled();
  });
});

describe('getChatNameOrFail', () => {
  let chatServiceMock: Mocked<ChatService>;
  let groupServiceMock: Mocked<GroupService>;

  const GROUP_JID = '120363000000000000@g.us';

  beforeEach(() => {
    chatServiceMock = mock<ChatService>();
    groupServiceMock = mock<GroupService>();
  });

  it('returns name when found', async () => {
    groupServiceMock.getGroupInfo.mockResolvedValue({
      code: '200',
      message: 'ok',
      results: {
        groupId: GROUP_JID,
        name: 'Test Group',
        createdAt: '2025-01-01T00:00:00Z',
        participantCount: 5,
        isLocked: false,
        isAnnounce: false,
        isEphemeral: false,
      },
    });
    await expect(getChatNameOrFail(GROUP_JID, chatServiceMock, groupServiceMock)).resolves.toBe(
      'Test Group',
    );
  });

  it('throws when name is not found', async () => {
    groupServiceMock.getGroupInfo.mockResolvedValue(undefined);
    await expect(getChatNameOrFail(GROUP_JID, chatServiceMock, groupServiceMock)).rejects.toThrow(
      `Chat name not found for '${GROUP_JID}'`,
    );
  });
});
