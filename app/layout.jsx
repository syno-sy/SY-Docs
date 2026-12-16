import { Footer, Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import { Inter, JetBrains_Mono } from 'next/font/google';
import 'nextra-theme-docs/style.css';

// Downloaded at build time and served from the site, so no request to Google.
const sans = Inter({ subsets: ['latin'], display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], display: 'swap' });
// The Nextra theme reads its fonts from these variables.
const fonts = { '--x-font-sans': sans.style.fontFamily, '--x-font-mono': mono.style.fontFamily };

export const metadata = {
  title: { default: 'SY SmartPhone', template: '%s · SY SmartPhone' },
  description: 'Install, configure and set up the SY SmartPhone FiveM resource.',
};

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning style={fonts}>
      <Head />
      <body>
        <Layout
          navbar={<Navbar logo={<b>SY SmartPhone</b>} />}
          footer={<Footer>SY SmartPhone</Footer>}
          pageMap={await getPageMap()}
          search={null}
          editLink={null}
          feedback={{ content: null }}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
