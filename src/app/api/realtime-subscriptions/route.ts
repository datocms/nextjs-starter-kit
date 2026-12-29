import { buildRequestOptions } from '@/lib/datocms/executeQuery';
import { RequestRefusedError, TooManyRequestsError, createChannel } from 'datocms-listen';
import { draftMode } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';
import { handleUnexpectedError, invalidRequestResponse } from '../utils';

/*
 * A channel URL expires after some seconds, and the browser asks for a new one
 * each time it connects. Do not cache the response.
 */
export const dynamic = 'force-dynamic';

/**
 * This route handler creates a channel of the DatoCMS Real-time Updates API for
 * the browser. The API token stays on the server: the browser receives only the
 * URL of the channel, and opens it with no token.
 *
 * https://www.datocms.com/docs/real-time-updates-api/api-reference
 *
 * This route is public. It returns published content, or drafts if the visitor
 * is in Draft Mode. The browser sends only the query and its variables, and
 * `buildRequestOptions()` sets all the other options, as it does for the pages.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const { isEnabled: isDraftModeEnabled } = await draftMode();

  const body = await request.json().catch(() => null);

  if (typeof body?.query !== 'string') {
    return invalidRequestResponse('Missing query', 400);
  }

  try {
    const { url } = await createChannel(body.query, {
      variables: body.variables,
      ...buildRequestOptions({ includeDrafts: isDraftModeEnabled }),
    });

    return NextResponse.json({ url });
  } catch (error) {
    // The browser tries again after a 429, and stops after any other 4xx status
    if (error instanceof TooManyRequestsError || error instanceof RequestRefusedError) {
      const response = invalidRequestResponse(error.message, error.response.status);
      const retryAfter = error.response.headers.get('Retry-After');

      if (retryAfter) {
        response.headers.set('Retry-After', retryAfter);
      }

      return response;
    }

    return handleUnexpectedError(error);
  }
}
