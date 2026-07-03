import { Container } from "./container";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <Container className="editorial-rail min-h-screen px-5 md:px-8 lg:px-12">
      {children}
    </Container>
  );
}
