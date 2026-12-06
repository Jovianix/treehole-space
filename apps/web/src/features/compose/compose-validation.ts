export interface ThreadDraftFields {
  readonly categoryId: string;
  readonly content: string;
  readonly hasIdentity: boolean;
}

export function missingThreadFields({
  categoryId,
  content,
  hasIdentity,
}: ThreadDraftFields): readonly string[] {
  const missing: string[] = [];
  if (!categoryId) missing.push('选择板块');
  if (!content.trim()) missing.push('填写正文');
  if (!hasIdentity) missing.push('选择可用身份');
  return missing;
}

export function missingReplyFields({
  content,
  hasIdentity,
}: Pick<ThreadDraftFields, 'content' | 'hasIdentity'>): readonly string[] {
  const missing: string[] = [];
  if (!content.trim()) missing.push('填写正文');
  if (!hasIdentity) missing.push('选择可用身份');
  return missing;
}
