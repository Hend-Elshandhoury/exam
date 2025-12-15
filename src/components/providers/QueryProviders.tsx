import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "./components/react-query-providers";

export default function QueryProviders({ children }: { children: ReactNode }) {
  const client = getQueryClient();

  return (
    <>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </>
  );
}
