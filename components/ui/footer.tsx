export function Footer() {
  return (
    <footer className="w-full border-t mt-16">
      <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground space-y-2">
        <p>© {new Date().getFullYear()} <span className="font-medium">Christian Regueiro</span></p>

        <div className="flex justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/christianregueiro"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            LinkedIn
          </a>

          <span>·</span>

          <a
            href="https://github.com/ChristianRegueiro"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
