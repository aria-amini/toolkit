import { createServerFn, createServerOnlyFn } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'

import { getAuth } from './config'

type Session = Awaited<
	ReturnType<ReturnType<typeof getAuth>['api']['getSession']>
>

const sessions = new WeakMap<Request, Promise<Session>>()

// The session behind this request, looked up once however many times a
// handler asks. Server code calls this, not getCurrentSession: calling a
// server function from inside another runs its whole middleware stack again.
export const readSession = createServerOnlyFn(() => {
	const request = getRequest()
	const known = sessions.get(request)

	if (known) return known

	const session = getAuth().api.getSession({ headers: request.headers })
	sessions.set(request, session)

	return session
})

// For the browser and route loaders, which reach the session over the network.
export const getCurrentSession = createServerFn({ method: 'GET' }).handler(() =>
	readSession(),
)
