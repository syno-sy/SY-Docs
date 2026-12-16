import { Footer, Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import 'nextra-theme-docs/style.css';

export const metadata = {
  title: { default: 'SY SmartPhone', template: '%s · SY SmartPhone' },
  description: 'Install, configure and set up the SY SmartPhone FiveM resource.',
};

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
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
