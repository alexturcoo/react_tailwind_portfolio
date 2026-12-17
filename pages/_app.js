import Head from "next/head";
import { Navbar } from "../components/navbar";
import { Bottombar } from "../components/bottombar";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  return (
    <div className="site-shell" id="top">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/helix.svg" type="image/svg+xml" />
      </Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <Component {...pageProps} />
      </main>
      <Bottombar />
    </div>
  );
}

export default MyApp;
