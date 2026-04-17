'use client';
import { FetchKitProvider, ToastContainer } from 'react-fetch-kit';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <FetchKitProvider  config={{ devMode: true }}>
      <ToastContainer position="top-right" />
      {children}
    </FetchKitProvider>
  );
}
