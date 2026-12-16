export const ASSISTANT_CAPABILITIES = { chat: false, voice: false } as const;

/** Connection contract for the later conversation phase; phase 1 exposes contact links only. */
export interface AssistantTransport {
  send(input: { message: string; pageContext: string }): Promise<{ text: string }>;
}
