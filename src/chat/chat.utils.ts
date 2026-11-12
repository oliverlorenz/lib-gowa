import { type GroupService } from '../group/index.js';
import { type ChatService } from './chat.service.js';

export function isGroupChat(chatId: string): boolean {
  return chatId.endsWith('@g.us');
}

export function isDirectChat(chatId: string): boolean {
  return chatId.endsWith('@s.whatsapp.net');
}

export async function getChatName(
  chatId: string,
  chatService: ChatService,
  groupService: GroupService,
): Promise<string | undefined> {
  if (isGroupChat(chatId)) {
    const info = await groupService.getGroupInfo({ group_id: chatId });
    return info?.results.name;
  }
  if (isDirectChat(chatId)) {
    const list = await chatService.listChats();
    return list?.results.data.find((c) => c.jid === chatId)?.name;
  }
  return undefined;
}

export async function getChatNameOrFail(
  chatId: string,
  chatService: ChatService,
  groupService: GroupService,
): Promise<string> {
  const name = await getChatName(chatId, chatService, groupService);
  if (name === undefined || name === '') throw new Error(`Chat name not found for '${chatId}'`);
  return name;
}
