import { beforeEach, describe, expect, it } from 'vitest';
import { NewsletterMapper } from './newsletter.mapper.js';
import {
  mockNewsletterResponse,
  mockUnfollowNewsletterRequest,
  mockGenericResponse,
} from './newsletter.mocks.js';

describe('NewsletterMapper', () => {
  let mapper: NewsletterMapper;

  beforeEach(() => {
    mapper = new NewsletterMapper();
  });

  it('maps NewsletterResponseDto', () => {
    expect(mapper.toNewsletterResponseDto(mockNewsletterResponse)).toEqual(mockNewsletterResponse);
  });

  it('maps newsletterId to UnfollowNewsletterRequestDto', () => {
    expect(mapper.toUnfollowNewsletterRequestDto('newsletter1')).toEqual(
      mockUnfollowNewsletterRequest,
    );
  });

  it('maps GenericResponseDto', () => {
    expect(mapper.toGenericResponseDto(mockGenericResponse)).toEqual(mockGenericResponse);
  });
});
