import type { TadaDocumentNode } from 'gql.tada';
import type { ComponentType } from 'react';
import { useQuerySubscription } from 'react-datocms/use-query-subscription';
import type { ContentComponentType } from './generatePageComponent';

/**
 * Generates a Client Component that subscribes to DatoCMS's Real-time Updates
 * API using the `useQuerySubscription` hook. The generated component receives
 * updates on content changes, and re-renders the `contentComponent`.
 *
 * The props reach the browser, so they never contain the API token. The hook
 * asks a route of this website to create the channel. The route has the token,
 * and selects published content or drafts.
 *
 * @see src/app/api/realtime-subscriptions/route.ts
 */
export function generateRealtimeComponent<PageProps, Result, Variables>({
  query,
  contentComponent: ContentComponent,
}: GenerateRealtimeComponentOptions<PageProps, Result, Variables>) {
  const RealtimeComponent: RealtimeComponentType<PageProps, Result, Variables> = ({
    pageProps,
    variables,
    initialData,
  }) => {
    const { data, error } = useQuerySubscription<Result, Variables>({
      channelCreationUrl: '/api/realtime-subscriptions',
      query,
      variables,
      initialData,
    });

    /*
     * The server can refuse to start the subscription, or to connect it again
     * (for example, the request is not valid). Then the page has no live
     * updates, but `data` is still valid: it is the last content received, or
     * the initial content if there is no update.
     */
    const isWithoutLiveUpdates =
      error?.code === 'SUBSCRIPTION_NOT_STARTED' || error?.code === 'SUBSCRIPTION_STOPPED';

    // Feel free to customize your way of rendering the other errors
    if (error && !isWithoutLiveUpdates) {
      return (
        <div>
          <pre>{error.code}</pre>: {error.message}
        </div>
      );
    }

    if (!data) return null;

    return <ContentComponent {...pageProps} data={data} />;
  };

  return RealtimeComponent;
}

type GenerateRealtimeComponentOptions<PageProps, Result, Variables> = {
  query: TadaDocumentNode<Result, Variables>;
  contentComponent: ContentComponentType<PageProps, Result>;
};

export type RealtimeComponentType<PageProps, Result, Variables> = ComponentType<{
  pageProps: PageProps;
  /** The variables of the GraphQL query. */
  variables: Variables;
  /** The content to show until the first update. */
  initialData: Result;
}>;
