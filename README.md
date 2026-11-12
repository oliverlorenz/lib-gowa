
# lib-gowa

A TypeScript library for the [GoWA](https://github.com/aldinokemal/go-whatsapp-web-multidevice) (Go WhatsApp Web Multidevice) REST API. Covers app management, multi-device management, chats, groups, messages, newsletters, sending messages, and users.

Published as `@oliverlorenz/lib-gowa` to the GitHub npm registry.

## Installation

```bash
npm install @oliverlorenz/lib-gowa
```

The package is ESM-only (`"type": "module"`) and requires Node.js >= 22. CommonJS consumers can load it via `require()` on Node.js >= 22.12 (`require(esm)`), or via dynamic `import()`.

## Usage

Each domain exposes a service class with a static `create` factory that accepts an Axios instance. Every method has a nullable variant returning `T | undefined` and an `OrFail` variant that throws if the response is absent.

```typescript
import axios from 'axios';
import { AppService, SendService } from '@oliverlorenz/lib-gowa';

const httpClient = axios.create({
  baseURL: 'http://localhost:3000',
});

const app = AppService.create(httpClient);
const send = SendService.create(httpClient);

// Check connection status
const status = await app.getStatusOrFail();
console.log(status.results.is_connected); // true

// Send a message
await send.sendMessageOrFail({
  phone: '628123456789@s.whatsapp.net',
  message: 'Hello from lib-gowa!',
  isForwarded: false,
});
```

## Services

### AppService

Manages the WhatsApp connection lifecycle.

```typescript
const app = AppService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `login()` | Initiate login (returns QR code link) |
| `loginWithPairingCode(phone)` | Initiate login with pairing code |
| `logout()` | Disconnect and remove session |
| `reconnect()` | Reconnect to WhatsApp |
| `getListOfConnectedDevices()` | List all connected devices |
| `getStatus()` | Get connection status (`is_connected`, `is_logged_in`, `device_id`) |

All methods also have an `OrFail` variant (e.g. `loginOrFail()`).

---

### DeviceService

Multi-device management (GoWA v8+). Create, inspect, and control multiple WhatsApp accounts on a single server instance.

```typescript
const devices = DeviceService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `listDevices()` | List all registered devices |
| `addDevice(deviceId?)` | Register a new device slot |
| `getDevice(deviceId)` | Get device info |
| `removeDevice(deviceId)` | Remove a device |
| `loginDevice(deviceId)` | Initiate QR login for a device |
| `loginDeviceWithCode(deviceId, phone)` | Initiate pairing code login for a device |
| `logoutDevice(deviceId)` | Logout a device |
| `reconnectDevice(deviceId)` | Reconnect a device |
| `getDeviceStatus(deviceId)` | Get connection status of a device |

All methods also have an `OrFail` variant.

---

### UserService

Retrieve user information.

```typescript
const users = UserService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `getUserInfo(phone)` | Get user profile info |
| `getUserAvatar(phone, isPreview?, isCommunity?)` | Get user avatar URL |
| `changeUserAvatar(avatar)` | Update own avatar |
| `changeUserPushName(pushName)` | Update own display name |
| `getUserPrivacy()` | Get own privacy settings |
| `getUserGroups()` | List own groups |
| `getUserNewsletters()` | List own newsletters |
| `getUserContacts()` | List own contacts |
| `checkUser(phone)` | Check if a number is on WhatsApp |
| `getBusinessProfile(phone)` | Get business profile info |

All methods also have an `OrFail` variant.

---

### SendService

Send all message types.

```typescript
const send = SendService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `sendMessage(dto)` | Send a text message (supports `mentions`, `replyMessageId`, `duration`) |
| `sendImageByBlob(dto)` / `sendImageByUrl(dto)` | Send an image |
| `sendAudioByBlob(dto)` / `sendAudioByUrl(dto)` | Send audio |
| `sendFileByBlob(dto)` | Send a file |
| `sendStickerByBlob(dto)` / `sendStickerByUrl(dto)` | Send a sticker (auto-converts to WebP) |
| `sendVideoByBlob(dto)` / `sendVideoByUrl(dto)` | Send a video (supports `gifPlayback`) |
| `sendContact(dto)` | Send a contact card |
| `sendLink(dto)` | Send a link preview |
| `sendLocation(dto)` | Send a location |
| `sendPoll(dto)` | Send a poll |
| `sendPresence(dto)` | Set own presence (`available` / `unavailable`) |
| `sendChatPresence(dto)` | Set typing/recording indicator in a chat |

All methods also have an `OrFail` variant.

**Ghost mentions example:**

```typescript
await send.sendMessageOrFail({
  phone: '628123456789@g.us', // group JID
  message: 'Good morning everyone!',
  isForwarded: false,
  mentions: ['@everyone'], // mention all participants without showing @ in text
});
```

---

### MessageService

Manipulate sent messages.

```typescript
const messages = MessageService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `revokeMessage(dto)` | Revoke (unsend) a message |
| `deleteMessage(dto)` | Delete a message for yourself |
| `reactMessage(dto)` | React to a message with an emoji |
| `updateMessage(dto)` | Edit a sent message |
| `readMessage(dto)` | Mark a message as read |
| `starMessage(dto)` | Star a message |
| `unstarMessage(dto)` | Unstar a message |
| `downloadMessageMedia(messageId, phone)` | Download media from a message (returns base64) |

All methods also have an `OrFail` variant.

---

### ChatService

List chats and manage chat settings.

```typescript
const chats = ChatService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `listChats(params?)` | List chats with optional filtering/pagination |
| `getChatMessages(chatJid, params?)` | Get messages for a chat |
| `labelChat(chatJid, payload)` | Add or remove a label |
| `pinChat(chatJid, payload)` | Pin or unpin a chat |
| `archiveChat(chatJid, payload)` | Archive or unarchive a chat |
| `setDisappearingTimer(chatJid, payload)` | Set disappearing messages timer (0 / 86400 / 604800 / 7776000 s) |

All methods also have an `OrFail` variant.

#### Chat utility functions

```typescript
import { isGroupChat, isDirectChat, getChatName, getChatNameOrFail } from '@oliverlorenz/lib-gowa';

isGroupChat('120363000000000000@g.us');      // true
isDirectChat('491234567890@s.whatsapp.net'); // true

const name = await getChatName(chatId, chatService, groupService); // 'My Group' | 'John Doe' | undefined
const name = await getChatNameOrFail(chatId, chatService, groupService); // throws if not found
```

| Function | Description |
| --- | --- |
| `isGroupChat(chatId)` | Returns `true` if the JID belongs to a group chat (`@g.us`) |
| `isDirectChat(chatId)` | Returns `true` if the JID belongs to a 1:1 chat (`@s.whatsapp.net`) |
| `getChatName(chatId, chatService, groupService)` | Returns the display name of a group or direct chat, or `undefined` |
| `getChatNameOrFail(chatId, chatService, groupService)` | Like `getChatName`, but throws if no name is found |

---

### GroupService

Manage groups and participants.

```typescript
const groups = GroupService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `getGroupInfo(request)` | Get group metadata |
| `createGroup(dto)` | Create a new group |
| `getGroupParticipants(dto)` | List group participants |
| `addParticipantToGroup(dto)` | Add a participant |
| `removeParticipantFromGroup(dto)` | Remove a participant |
| `promoteParticipantToAdmin(dto)` | Promote to admin |
| `demoteParticipantToMember(dto)` | Demote to member |
| `exportGroupParticipants(dto)` | Export participant list |
| `joinGroupWithLink(dto)` | Join via invite link |
| `getGroupInfoFromLink(dto)` | Get group info from an invite link |
| `getGroupParticipantRequests(dto)` | List pending join requests |
| `approveGroupParticipantRequest(dto)` | Approve a join request |
| `rejectGroupParticipantRequest(dto)` | Reject a join request |
| `leaveGroup(dto)` | Leave a group |
| `setGroupPhoto(dto)` | Change group photo |
| `setGroupName(dto)` | Rename a group |
| `setGroupLocked(dto)` | Lock or unlock group settings |
| `setGroupAnnounce(dto)` | Enable or disable announce mode |
| `setGroupTopic(dto)` | Change group description |
| `getGroupInviteLink(dto)` | Get the group invite link |

All methods also have an `OrFail` variant.

---

### NewsletterService

Manage WhatsApp newsletter (channel) subscriptions.

```typescript
const newsletters = NewsletterService.create(httpClient);
```

| Method | Description |
| --- | --- |
| `getMyNewsletters()` | List subscribed newsletters |
| `unfollowNewsletter(newsletterId)` | Unsubscribe from a newsletter |

All methods also have an `OrFail` variant.

---

## Error handling

Every service method has two variants:

```typescript
// Returns T | undefined — caller decides how to handle absence
const result = await send.sendMessage(dto);
if (!result) { /* handle */ }

// Throws Error if response is absent
const result = await send.sendMessageOrFail(dto);
```

## License

MIT
