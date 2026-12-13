import './bootstrap';
import '../css/app.css';
import '../assets/scss/variable.scss'
import 'react-toastify/dist/ReactToastify.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { initSigescAnalytics } from '@/services/analytics';

const appName = import.meta.env.VITE_APP_NAME || 'SIGESC';

createInertiaApp({
    title: (title) => (title.includes('SIGESC') ? title : `${title} - ${appName}`),
    resolve: (name) => resolvePageComponent(`./Pages/${name}.tsx`, import.meta.glob('./Pages/**/*.tsx')),
    setup({ el, App, props }) {
        initSigescAnalytics();
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#00a5cf',
    },
});
