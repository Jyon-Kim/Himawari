import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  content: string;
  className?: string;
}

export function MarkdownContent({ content, className = "" }: MarkdownContentProps) {
  return (
    <div
      className={`prose-himawari text-[15px] font-light leading-[1.9] text-foreground/80 ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="font-display mb-4 text-2xl font-normal text-foreground">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="font-display mb-3 text-xl font-normal text-foreground">
              {children}
            </h2>
          ),
          p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
          blockquote: ({ children }) => (
            <blockquote className="my-4 border-l-2 border-primary/30 pl-4 text-muted italic">
              {children}
            </blockquote>
          ),
          strong: ({ children }) => (
            <strong className="font-medium text-foreground">{children}</strong>
          ),
          em: ({ children }) => <em className="text-muted">{children}</em>,
          ul: ({ children }) => (
            <ul className="mb-4 list-disc space-y-1 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 list-decimal space-y-1 pl-5">{children}</ol>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-primary underline decoration-primary/30 underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          code: ({ children }) => (
            <code className="rounded bg-primary/8 px-1.5 py-0.5 text-[13px] text-foreground/70">
              {children}
            </code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
