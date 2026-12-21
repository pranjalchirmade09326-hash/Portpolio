import '../index.css';

export const metadata = {
  title: 'Pranjal Chirmade | Agentic AI Developer & Full-Stack Software Engineer',
  description:
    'Portfolio of Pranjal Chirmade - Agentic AI Developer & Full-Stack Software Engineer specializing in Python, FastAPI, LangChain, LangGraph, RAG, Gemini API, React.js, Next.js, and PostgreSQL.',
  authors: [{ name: 'Pranjal Chirmade' }],
  keywords: [
    'Pranjal Chirmade',
    'Agentic AI Developer',
    'AI Developer',
    'Full-Stack Software Engineer',
    'Python',
    'FastAPI',
    'LangChain',
    'LangGraph',
    'RAG',
    'React.js',
    'Next.js',
    'PostgreSQL',
  ],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    title: 'Pranjal Chirmade | Full-Stack Developer & AI/ML Solutions',
    description:
      'Explore production systems, healthcare telemedicine platforms, mobile apps, and full-stack architectures engineered by Pranjal Chirmade.',
    images: ['/assets/developer-workspace-bg.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pranjal Chirmade | Full-Stack Developer & AI/ML Solutions',
    description:
      'Explore production systems, healthcare telemedicine platforms, mobile apps, and full-stack architectures engineered by Pranjal Chirmade.',
    images: ['/assets/developer-workspace-bg.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Geist+Mono:wght@400;500;600&family=Geist:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
