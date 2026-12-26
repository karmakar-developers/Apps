import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          app: path.resolve(__dirname, 'expense-insights/index.html'),
          privacy: path.resolve(__dirname, 'expense-insights/expense-insights-privacy.html'),
          terms: path.resolve(__dirname, 'expense-insights/expense-insights-terms.html'),
          deletion: path.resolve(__dirname, 'expense-insights/expense-insights-account-deletion.html'),
          faq: path.resolve(__dirname, 'expense-insights/expense-insights-faq.html'),
          chessMasters: path.resolve(__dirname, 'chess-masters/index.html'),
          chessMastersDeletion: path.resolve(__dirname, 'chess-masters/chess-masters-account-deletion.html'),
          chessMastersPrivacy: path.resolve(__dirname, 'chess-masters/chess-masters-privacy.html'),
          chessMastersTerms: path.resolve(__dirname, 'chess-masters/chess-masters-terms.html'),
          netWorth: path.resolve(__dirname, 'net-worth/index.html'),
          netWorthDeletion: path.resolve(__dirname, 'net-worth/Net-Worth-Account-Deletion.html'),
          netWorthPrivacy: path.resolve(__dirname, 'net-worth/net-worth-privacy.html'),
          netWorthTerms: path.resolve(__dirname, 'net-worth/net-worth-terms.html'),
          siteDirectory: path.resolve(__dirname, 'site-directory/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
