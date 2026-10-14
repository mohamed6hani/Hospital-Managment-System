import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import Head from 'next/head'
import '../styles.css'

export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter()
  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen">
      <Head>
        <title>ClinicFlow Pro | HMS Web Platform</title>
        <meta
          name="description"
          content="ClinicFlow Pro: hospital operations prototype with registration, appointments, EMR, orders, pharmacy, and billing."
        />
      </Head>
      <Component {...pageProps} />
    </div>
  )
}
