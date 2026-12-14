import { useToast } from './toast';

export function useCopyText() {
  const toast = useToast();
  return async (text: string, label: string) => {
    // The LAN dev server runs over HTTP, where the Clipboard API is unavailable.
    if (!window.isSecureContext) {
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      toast(copied ? label + '已复制。' : '复制失败，请检查浏览器剪贴板权限。');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast(label + '已复制。');
    } catch {
      toast('复制失败，请检查浏览器剪贴板权限。');
    }
  };
}
