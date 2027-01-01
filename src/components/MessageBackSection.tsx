import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Heart } from 'lucide-react';
import { ChapterReveal } from './ChapterReveal';

const WHATSAPP_URL = 'https://wa.me/message/B7W3BS4G6EP7O1';

type SendState = 'idle' | 'copied' | 'copy_failed';

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    temp.style.top = '0';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.focus();
    temp.select();
    temp.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}

export function MessageBackSection() {
  const [message, setMessage] = useState('');
  const [sendState, setSendState] = useState<SendState>('idle');
  const [validationError, setValidationError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const openWhatsApp = () => {
    const link = document.createElement('a');
    link.href = WHATSAPP_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSend = async () => {
    const trimmed = message.trim();
    if (!trimmed) {
      setValidationError('Write a few words first, baby — I’d love to read them.');
      textareaRef.current?.focus();
      return;
    }

    setValidationError(null);
    const copied = await copyToClipboard(trimmed);
    setSendState(copied ? 'copied' : 'copy_failed');
    openWhatsApp();
  };

  const handleManualCopy = async () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    const copied = await copyToClipboard(trimmed);
    setSendState(copied ? 'copied' : 'copy_failed');
    if (!copied) {
      textareaRef.current?.focus();
      textareaRef.current?.select();
    }
  };

  return (
    <section
      id="reply"
      aria-labelledby="reply-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <ChapterReveal>
        <div className="mx-auto max-w-xl">
          <div className="mb-10 text-center">
            <p className="font-sans text-xs tracking-[0.2em] text-[#d8b878]/90">
              Write back to Ayinde
            </p>
            <h2
              id="reply-heading"
              className="mt-3 font-display text-[clamp(2rem,4.8vw,3rem)] font-normal tracking-[0.01em] text-[#f7f3eb]"
            >
              Your First Words to Me in 2027
            </h2>
            <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-[#c9c2b5]">
              Write anything on your heart. When you tap the button below, your message is copied so you can paste it right into our WhatsApp chat.
            </p>
          </div>

          <div className="space-y-5">
            <label htmlFor="ayoka-message" className="sr-only">
              Your message for Ayinde
            </label>
            <textarea
              ref={textareaRef}
              id="ayoka-message"
              rows={5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (validationError) setValidationError(null);
                if (sendState !== 'idle') setSendState('idle');
              }}
              placeholder="Tell me your wishes for us this year, baby…"
              className="w-full resize-y border border-[#d8b878]/35 bg-[#0a1226]/78 px-5 py-4 font-display text-xl leading-relaxed text-[#f7f3eb] placeholder:italic placeholder:text-[#c9c2b5]/55 backdrop-blur-sm transition-colors duration-200 focus:border-[#edd8a7] focus:outline-none sm:text-[1.35rem]"
            />

            {validationError && (
              <p
                role="alert"
                className="font-sans text-xs leading-relaxed text-[#edd8a7]"
              >
                {validationError}
              </p>
            )}

            <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={handleSend}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 border border-[#d8b878] bg-[#d8b878] px-8 py-3 font-sans text-sm font-medium tracking-[0.04em] whitespace-nowrap text-[#060b18] transition-all duration-200 hover:border-[#edd8a7] hover:bg-[#edd8a7] active:scale-[0.98] sm:w-auto"
              >
                <Heart className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>Send to My Love</span>
              </button>

              {message.trim().length > 0 && (
                <button
                  type="button"
                  onClick={handleManualCopy}
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 font-sans text-xs text-[#c9c2b5] transition-colors duration-200 hover:text-[#edd8a7]"
                >
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>Copy message only</span>
                </button>
              )}
            </div>

            {sendState !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 border border-[#d8b878]/35 bg-[#0a1226]/85 px-5 py-4 text-left backdrop-blur-sm"
              >
                {sendState === 'copied' ? (
                  <p className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[#f7f3eb]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#edd8a7]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span>
                      Your message is copied. When our WhatsApp chat opens, just paste it and press Send.
                    </span>
                  </p>
                ) : (
                  <p className="font-sans text-sm leading-relaxed text-[#f7f3eb]">
                    Your browser blocked automatic copying. Select and copy your message above, then paste it into our WhatsApp chat and press Send.
                  </p>
                )}

                <div className="mt-3.5 pl-6">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#d8b878]/60 font-sans text-xs font-medium text-[#edd8a7] transition-colors duration-200 hover:border-[#edd8a7]"
                  >
                    <span>Open WhatsApp chat</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </ChapterReveal>
    </section>
  );
}
