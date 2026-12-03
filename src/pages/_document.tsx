import { Head, Html, Main, NextScript } from "next/document";
import { THEME_INIT_SCRIPT } from "~/lib/season";

export default function Document() {
  return (
    // The init script may add data-theme before React hydrates.
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
