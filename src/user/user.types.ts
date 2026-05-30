// Domain types for User endpoints (based on WhatsApp MultiDevice OpenAPI)

export interface UserInfoResponse {
  code: string;
  message: string;
  results: {
    verified_name: string;
    status: string;
    picture_id: string;
    devices: Array<{
      User: string;
      Agent: number;
      Device: string;
      Server: string;
      AD: boolean;
    }>;
  };
}

export interface UserAvatarResponse {
  code: string;
  message: string;
  results: {
    url: string;
    id: string;
    type: string;
  };
}

export interface UserPrivacyResponse {
  code: string;
  message: string;
  results: {
    group_add: string;
    last_seen: string | null;
    status: string;
    profile: string;
    read_receipts: string;
  };
}

export interface UserGroupResponse {
  code: string;
  message: string;
  results: {
    data: Array<{
      JID: string;
      OwnerJID: string;
      Name: string;
      NameSetAt: string;
      NameSetBy: string;
      GroupCreated: string;
      ParticipantVersionID: string;
      Participants: Array<{
        JID: string;
        IsAdmin: boolean;
        IsSuperAdmin: boolean;
        Error: number;
      }>;
    }>;
  };
}

export interface NewsletterResponse {
  code: string;
  message: string;
  results: {
    data: Array<{
      id: string;
      state: {
        type: string;
      };
      thread_metadata: {
        creation_time: string;
        invite: string;
        name: {
          text: string;
          id: string;
          update_time: string;
        };
        description: {
          text: string;
          id: string;
          update_time: string;
        };
        subscribers_count: string;
        verification: string;
        picture: {
          url: string;
          id: string;
          type: string;
          direct_path: string;
        };
        preview: {
          url: string;
          id: string;
          type: string;
          direct_path: string;
        };
        settings: {
          reaction_codes: {
            value: string;
          };
        };
        viewer_metadata: {
          mute: string;
          role: string;
        };
      };
    }>;
  };
}

export interface MyListContactsResponse {
  code: string;
  message: string;
  results: {
    data: Array<{
      jid: string;
      name: string;
    }>;
  };
}

export interface UserCheckResponse {
  code: string;
  message: string;
  results: {
    is_on_whatsapp: boolean;
  };
}

export interface BusinessProfileResponse {
  code: string;
  message: string;
  results: {
    jid: string;
    email: string;
    address: string;
    categories: Array<{
      id: string;
      name: string;
    }>;
    profile_options: Record<string, unknown>;
    business_hours_timezone: string;
    business_hours: Array<{
      day_of_week: string;
      mode: string;
      open_time: string;
      close_time: string;
    }>;
  };
}
