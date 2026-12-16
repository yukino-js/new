import type { PropsWithChildren } from 'preact/compat';
import Navbar from './navbar';

function RootLayout({ children }: NonNullable<PropsWithChildren>) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default RootLayout;
