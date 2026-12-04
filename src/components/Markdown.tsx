import ReactMarkdown from 'react-markdown'
import { Link } from 'react-router'
import { useGlossarySheet } from './GlossarySheet'

/**
 * Markdown do conteúdo. Links especiais:
 * - `gloss:id` abre o verbete do glossário num bottom-sheet;
 * - caminhos internos (`/aprender/...`) usam o router;
 * - http(s) abre em nova aba.
 */
export function Markdown({ children }: { children: string }) {
  const { open } = useGlossarySheet()
  return (
    <div className="space-y-3 text-[17px] leading-relaxed text-ink [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mt-1">
      <ReactMarkdown
        components={{
          a({ href, children: linkChildren }) {
            if (href?.startsWith('gloss:')) {
              const id = href.slice('gloss:'.length)
              return (
                <button
                  type="button"
                  onClick={() => open(id)}
                  className="cursor-pointer rounded-sm font-medium text-stone underline decoration-dotted underline-offset-4 hover:text-ink"
                >
                  {linkChildren}
                </button>
              )
            }
            if (href?.startsWith('/')) {
              return (
                <Link to={href} className="font-medium text-stone underline underline-offset-4">
                  {linkChildren}
                </Link>
              )
            }
            return (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-stone underline underline-offset-4"
              >
                {linkChildren}
              </a>
            )
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
