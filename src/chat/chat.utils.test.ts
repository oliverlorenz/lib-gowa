import { isDirectChat, isGroupChat } from './chat.utils';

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
