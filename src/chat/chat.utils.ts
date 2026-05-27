export function isGroupChat(chatId: string): boolean {
  return chatId.endsWith('@g.us');
}

export function isDirectChat(chatId: string): boolean {
  return chatId.endsWith('@s.whatsapp.net');
}
