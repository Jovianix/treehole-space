import { useToast } from '../../shared/ui/toast';

export function useCopyText(): (text: string, label?: string) => Promise<boolean> {
  const toast = useToast();

  return async (text, label = '内容') => {
    try {
      await navigator.clipboard.writeText(text);
      toast(`${label}已复制。`);
      return true;
    } catch {
      toast('复制失败，请手动选择文本。');
      return false;
    }
  };
}
