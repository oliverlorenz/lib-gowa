import {
  type NewsletterResponseDto,
  type UnfollowNewsletterRequestDto,
  type NewsletterGenericResponseDto,
  type NewsletterDto,
} from './newsletter.types.js';

const mockNewsletterDto: NewsletterDto = {
  id: 'newsletter1',
  state: { type: 'active' },
  threadMetadata: {
    creationTime: '2025-10-14T00:00:00Z',
    invite: 'invite1',
    name: { text: 'Newsletter Name', id: 'name1', updateTime: '2025-10-14T00:00:00Z' },
    description: { text: 'Description', id: 'desc1', updateTime: '2025-10-14T00:00:00Z' },
    subscribersCount: '100',
    verification: 'verified',
  },
  picture: {
    url: 'https://example.com/pic.jpg',
    id: 'pic1',
    type: 'image',
    directPath: '/direct/path',
    preview: {
      url: 'https://example.com/preview.jpg',
      id: 'preview1',
      type: 'image',
      directPath: '/direct/preview',
    },
  },
  settings: {
    reactionCodes: { value: '👍' },
    viewerMetadata: { mute: 'false', role: 'subscriber' },
  },
};

export const mockNewsletterResponse: NewsletterResponseDto = {
  code: '200',
  message: 'ok',
  results: {
    data: [mockNewsletterDto],
  },
};

export const mockUnfollowNewsletterRequest: UnfollowNewsletterRequestDto = {
  newsletterId: 'newsletter1',
};

export const mockGenericResponse: NewsletterGenericResponseDto = {
  code: '200',
  message: 'ok',
  results: 'success',
};
