import * as Sentry from '@sentry/tanstackstart-react'
import { ENV } from 'varlock/env'

const dsn: string | undefined = import.meta.env.VITE_PUBLIC_SENTRY_DSN

if (dsn)
	Sentry.init({
		dsn,
		// Errors are always reported. In production a fifth of page loads and
		// navigations are traced; previews and development trace every one.
		tracesSampleRate: ENV.APP_ENV === 'production' ? 0.2 : 1.0,
		enableLogs: true,
	})
