import {
  type UserInfoResponse,
  type UserAvatarResponse,
  type UserPrivacyResponse,
  type UserGroupResponse,
  type NewsletterResponse,
  type MyListContactsResponse,
  type UserCheckResponse,
  type BusinessProfileResponse,
} from './user.types.js';

export const mockUserInfoResponse: UserInfoResponse = {
  code: '200',
  message: 'ok',
  results: {
    verified_name: 'John Doe',
    status: 'active',
    picture_id: 'pic123',
    devices: [{ User: 'user1', Agent: 1, Device: 'device1', Server: 'server1', AD: false }],
  },
};

export const mockUserAvatarResponse: UserAvatarResponse = {
  code: '200',
  message: 'ok',
  results: {
    url: 'https://example.com/avatar.jpg',
    id: 'avatar1',
    type: 'image',
  },
};

export const mockUserPrivacyResponse: UserPrivacyResponse = {
  code: '200',
  message: 'ok',
  results: {
    group_add: 'all',
    last_seen: null,
    status: 'everyone',
    profile: 'everyone',
    read_receipts: 'enabled',
  },
};

export const mockUserGroupResponse: UserGroupResponse = {
  code: '200',
  message: 'ok',
  results: {
    data: [
      {
        JID: 'group1',
        OwnerJID: 'owner1',
        Name: 'Group Name',
        NameSetAt: '2025-10-14T00:00:00Z',
        NameSetBy: 'user1',
        GroupCreated: '2025-10-14T00:00:00Z',
        ParticipantVersionID: 'v1',
        Participants: [{ JID: 'user1', IsAdmin: true, IsSuperAdmin: false, Error: 0 }],
      },
    ],
  },
};

export const mockNewsletterResponse: NewsletterResponse = {
  code: '200',
  message: 'ok',
  results: {
    data: [
      {
        id: 'newsletter1',
        state: { type: 'active' },
        thread_metadata: {
          creation_time: '2025-10-14T00:00:00Z',
          invite: 'invite1',
          name: { text: 'Newsletter Name', id: 'name1', update_time: '2025-10-14T00:00:00Z' },
          description: { text: 'Description', id: 'desc1', update_time: '2025-10-14T00:00:00Z' },
          subscribers_count: '100',
          verification: 'verified',
          picture: {
            url: 'https://example.com/pic.jpg',
            id: 'pic1',
            type: 'image',
            direct_path: '/direct/path',
          },
          preview: {
            url: 'https://example.com/preview.jpg',
            id: 'preview1',
            type: 'image',
            direct_path: '/direct/preview',
          },
          settings: { reaction_codes: { value: '👍' } },
          viewer_metadata: { mute: 'false', role: 'subscriber' },
        },
      },
    ],
  },
};

export const mockMyListContactsResponse: MyListContactsResponse = {
  code: '200',
  message: 'ok',
  results: {
    data: [{ jid: 'user1', name: 'John Doe' }],
  },
};

export const mockUserCheckResponse: UserCheckResponse = {
  code: '200',
  message: 'ok',
  results: {
    is_on_whatsapp: true,
  },
};

export const mockBusinessProfileResponse: BusinessProfileResponse = {
  code: '200',
  message: 'ok',
  results: {
    jid: 'user1',
    email: 'john@example.com',
    address: '123 Main St',
    categories: [{ id: 'cat1', name: 'Retail' }],
    profile_options: {},
    business_hours_timezone: 'Europe/Berlin',
    business_hours: [
      { day_of_week: 'Monday', mode: 'open', open_time: '09:00', close_time: '18:00' },
    ],
  },
};
