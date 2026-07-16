import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Layout } from '@/components/layout';
import { LanguageProvider, useLang } from '@/lib/language-context';

import Landing from '@/pages/landing';
import DashboardPage from '@/pages/dashboard';
import UploadPage from '@/pages/upload';
import AnalysisDetail from '@/pages/analysis';
import AssistantPage from '@/pages/assistant';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/dashboard" component={DashboardPage} />
        <Route path="/upload" component={UploadPage} />
        <Route path="/analyses/:id" component={AnalysisDetail} />
        <Route path="/assistant" component={AssistantPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function AppInner() {
  const { lang } = useLang();
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="dark min-h-[100dvh] bg-background font-sans text-foreground selection:bg-primary/30">
        <Router />
      </div>
    </WouterRouter>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AppInner />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
