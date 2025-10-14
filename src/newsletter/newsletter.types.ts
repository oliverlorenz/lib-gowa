import { CamelCasedPropertiesDeep } from 'type-fest';

///////////////////////////////////////////////////////////////////////////////
// Newsletter DTOs
///////////////////////////////////////////////////////////////////////////////

export type NewsletterStateDto = {
  type: string;
};

export type NewsletterThreadMetadataDto = {
  creationTime: string;
  invite: string;
  name: {
    text: string;
    id: string;
    updateTime: string;
  };
  description: {
    text: string;
    id: string;
    updateTime: string;
  };
  subscribersCount: string;
  verification: string;
};

export type NewsletterPictureDto = {
  url: string;
  id: string;
  type: string;
  directPath: string;
  preview?: {
    url: string;
    id: string;
    type: string;
    directPath: string;
  };
};

export type NewsletterSettingsDto = {
  reactionCodes: {
    value: string;
  };
  viewerMetadata: {
    mute: string;
    role: string;
  };
};

export type NewsletterDto = {
  id: string;
  state: NewsletterStateDto;
  threadMetadata: NewsletterThreadMetadataDto;
  picture: NewsletterPictureDto;
  settings: NewsletterSettingsDto;
};

export type NewsletterResponseDto = {
  code: string;
  message: string;
  results: {
    data: NewsletterDto[];
  };
};

export type UnfollowNewsletterRequestDto = {
  newsletterId: string;
};

export type GenericResponseDto = {
  code: string;
  message: string;
  results: string | null;
};
