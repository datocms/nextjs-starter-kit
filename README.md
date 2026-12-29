<!--datocms-autoinclude-header start-->

<a href="https://www.datocms.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://www.datocms.com/brand/datocms-wordmark-white.svg"><img src="https://www.datocms.com/brand/datocms-wordmark-dark.svg" height="24" alt="DatoCMS"></picture></a>

[Visit the DatoCMS homepage](https://www.datocms.com) or see [What is DatoCMS?](#what-is-datocms)

---

<!--datocms-autoinclude-header end-->

# Next.js Starter Kit

This project aims to be a great starting point for your Next.js projects that need to interact with DatoCMS.

- 🔍 **Fully commented code** — Every file is commented and explained in detail, it will be impossible to get lost!
- 💯 **100% TypeScript** — Thanks to [gql.tada](https://gql-tada.0no.co/) every GraphQL query is fully typed, and your IDE will help you complete the GraphQL queries.
- 🛠️ **Minimal boilerplate** — The project is minimal and exposes only what is necessary to get started, without complicated models that need to be removed.
- 🚫 **Zero CSS** — There is only one CSS import, which you can remove to use your preferred CSS tool.
- 📝 **Full support for Next.js Draft Mode** — Your editors can always view the latest draft version of the content.
- ✏️ **Click-to-edit overlays** — Integrated [@datocms/content-link](https://www.npmjs.com/package/@datocms/content-link) for intuitive content editing. Click on any content element on your website to instantly open the DatoCMS editor for that specific field.
- 🧩 **Plugin ready** — Full integration with the [Web Previews](https://www.datocms.com/plugins/i/datocms-plugin-web-previews) plugin, including Visual Editing mode for seamless in-context editing, and [SEO/Readability Analysis](https://www.datocms.com/plugins/i/datocms-plugin-seo-readability-analysis).
- 🔄 **DatoCMS's Real-time Updates API** — On the `/real-time-updates` route, visitors see newly published content without a refresh, and editors in Draft Mode see every saved draft instantly.
- 🗑️ **Cache invalidation** — No need to re-deploy your website after each modification to your content, as it will be automatically updated thanks to DatoCMS webhooks.
- 🌐 **SEO Metadata** — Full integration between Next.js and the SEO settings coming from DatoCMS.

## How to use

### Quick start

1. [Create an account on DatoCMS](https://datocms.com).

2. Make sure that you have set up the [Github integration on Vercel](https://vercel.com/docs/git/vercel-for-github).

3. Let DatoCMS set everything up for you clicking this button below:

[![Deploy with DatoCMS](https://dashboard.datocms.com/deploy/button.svg)](https://dashboard.datocms.com/deploy?repo=datocms%2Fnextjs-starter-kit%3Amain)

### Local setup

Once the setup of the project and repo is done, clone the repo locally.

#### Set up environment variables

Copy the sample .env file:

```bash
cp .env.local.example .env.local
```

In your DatoCMS' project, go to the **Settings** menu at the top and click **API tokens**.

Copy the value of the **Content read-only** token into the `DATOCMS_READONLY_API_TOKEN` environment variable.

Then set the following additional variables:

- `DATOCMS_BASE_EDITING_URL`: Your DatoCMS project URL (e.g., `https://your-project.admin.datocms.com`). This enables click-to-edit overlays that link content directly to the DatoCMS editor.
- `SECRET_API_TOKEN`: A secure string (you can use `openssl rand -hex 32` or any other cryptographically-secure random string generator). It will be used to safeguard all route handlers from incoming requests from untrusted sources.

There's also an optional `DRAFT_MODE_DEMO_PASSWORD`: when set, its value pre-fills the Draft Mode prompt for every visitor. We only use it on our public demo, so that anyone can try Draft Mode. Leave it unset on your own project.

#### Run your project locally

```bash
npm install
npm run dev
```

Your website should be up and running on [http://localhost:3000](http://localhost:3000)!

## The API token

The project uses a single DatoCMS API token, `DATOCMS_READONLY_API_TOKEN`. It reads published content, drafts, and the Content Management API, so it stays on the server and never reaches a browser.

The server also decides which content to show: drafts when [Draft Mode](https://nextjs.org/docs/app/guides/draft-mode) is on, published content otherwise.

### Real-time updates

Visitors and editors get [real-time updates](https://www.datocms.com/docs/real-time-updates-api/api-reference) in the same way. The browser sends its GraphQL query to [`/api/realtime-subscriptions`](src/app/api/realtime-subscriptions/route.ts), a route of this project. The route adds the token, and returns the URL of a channel that the browser opens with no token.

The route is public and accepts any query, so anyone can use it to read the published content of your project. It returns drafts only to people in Draft Mode.

## VS Code

It is highly recommended to follow [these instructions](https://gql-tada.0no.co/get-started/installation#vscode-setup) for an optimal experience with Visual Studio Code, including features like diagnostics, auto-completions, and type hovers for GraphQL.

## Click-to-edit overlays

This starter kit includes [@datocms/content-link](https://www.npmjs.com/package/@datocms/content-link), which provides intuitive click-to-edit overlays for your content.

### How to use

When viewing your website in draft mode, **press and hold the Alt/Option key** to enable click-to-edit mode. Interactive overlays will appear on all editable content. Release the key to disable the overlays.

This feature works in two powerful ways:

### 1. Standalone website editing

Click on any content element to instantly open the DatoCMS editor for that specific field in a new tab. This makes it incredibly easy for editors to jump directly to the content they want to modify.

### 2. Web Previews plugin Visual Editing mode

When using the [Web Previews plugin](https://www.datocms.com/plugins/i/datocms-plugin-web-previews) in Visual Editing mode, clicking on content opens the field editor in a side panel right next to your preview. The integration also enables:

- **In-plugin navigation**: Users can navigate to different URLs within the Visual mode interface (like a browser navigation bar), and the preview automatically updates to show the corresponding page
- **Synchronized state**: The preview and DatoCMS interface stay in perfect sync

This bidirectional communication is established automatically when your preview runs inside the Web Previews plugin—no additional configuration needed on the code side. The plugin itself still needs to be installed and pointed at your app; the marketplace deploy does this for you, but see [Configuring Visual Editing manually](#configuring-visual-editing-manually) if you're setting things up outside that flow.

### How it works

The implementation consists of three parts:

1. **Data fetching** (`src/lib/datocms/executeQuery.ts:13`): When fetching draft content, the `contentLink: 'v1'` option embeds stega-encoded metadata into text fields
2. **ContentLink component** (`src/components/ContentLink/index.tsx`): Creates interactive overlays and handles the Web Previews plugin integration
3. **Layout integration** (`src/app/layout.tsx:41`): The ContentLink component is rendered only in draft mode

For more details, see the [package documentation](https://www.npmjs.com/package/@datocms/content-link).

### Configuring Visual Editing manually

When you deploy this starter through the [DatoCMS marketplace](https://dashboard.datocms.com/deploy?repo=datocms%2Fnextjs-starter-kit%3Amain), the Web Previews plugin (which powers Visual Editing) is installed and configured for you automatically by the [`/api/post-deploy`](src/app/api/post-deploy/route.tsx) route handler.

If you're **developing locally** or **deploying outside the one-click flow**, that step doesn't run, so you need to set the plugin up by hand. Here's how to reproduce it.

#### 1. Make your app reachable from DatoCMS

DatoCMS is a cloud service, and the Web Previews plugin runs inside the DatoCMS interface — not on your machine. When it needs preview links or wants to enable Draft Mode, **DatoCMS's own servers make an HTTP request to the URLs you configure here**. In other words, the traffic originates from DatoCMS in the cloud and has to travel _to_ your app.

That's why `http://localhost:3000` doesn't work: `localhost` means "the machine making the request," so DatoCMS would be calling itself, not your dev server. For DatoCMS to reach your app, the app has to be available at a public internet address.

- **Deployed app**: it already has one — use its public URL (e.g. `https://your-app.vercel.app`).
- **Local development**: your dev server is only reachable on your own network, so put a tunnel in front of it — e.g. [`ngrok http 3000`](https://ngrok.com/) or `cloudflared tunnel` — which gives you a public URL (e.g. `https://xxxx.ngrok-free.app`) that forwards incoming requests to your local `localhost:3000`.

In the steps below, replace `<BASE_URL>` with that public URL and `<SECRET_API_TOKEN>` with the value of your `SECRET_API_TOKEN` environment variable.

> If you deployed this starter with the one-click flow from the DatoCMS marketplace, that value was randomly generated for you during the setup, and shown to you on the last step of the wizard. If you no longer have it, set a new one among the environment variables of your hosting provider.

#### 2. Install the Web Previews plugin

In your DatoCMS project, go to **Settings > Plugins > Add a new plugin**, search for [**Web Previews**](https://www.datocms.com/plugins/i/datocms-plugin-web-previews), and install it.

#### 3. Configure the plugin

Open the plugin's settings and add a single frontend with the following values (these mirror exactly what `post-deploy` sets):

| Setting                                    | Value                                                       |
| ------------------------------------------ | ----------------------------------------------------------- |
| **Name**                                   | `Production`                                                |
| **Preview webhook URL**                    | `<BASE_URL>/api/preview-links?token=<SECRET_API_TOKEN>`     |
| **Enable draft mode URL** (Visual Editing) | `<BASE_URL>/api/draft-mode/enable?token=<SECRET_API_TOKEN>` |
| **Initial path** (Visual Editing)          | `/real-time-updates/home`                                   |
| **Start open**                             | enabled                                                     |

The **preview webhook** ([`/api/preview-links`](src/app/api/preview-links/route.tsx)) returns the draft/published preview links shown in the record sidebar. The **enable draft mode URL** ([`/api/draft-mode/enable`](src/app/api/draft-mode/enable/route.tsx)) is what puts Next.js into Draft Mode inside the Visual Editing iframe, so click-to-edit overlays and real-time updates work.

Both endpoints are guarded by `SECRET_API_TOKEN`; if the token in the URL doesn't match your environment variable, the requests are rejected with a `401`.

#### 4. Verify

Open a record in DatoCMS and switch to the Web Previews sidebar / Visual Editing mode. You should see the preview render, and holding **Alt/Option** should reveal the click-to-edit overlays described above.

> The other pieces that `post-deploy` sets up — the [SEO/Readability Analysis plugin](https://www.datocms.com/plugins/i/datocms-plugin-seo-readability-analysis) (`/api/seo-analysis`), a cache-invalidation webhook (`/api/invalidate-cache`), and the bundled private plugin (`/private-datocms-plugin`) — are independent of Visual Editing but can be configured the same way by reading [`src/app/api/post-deploy/route.tsx`](src/app/api/post-deploy/route.tsx), which is the authoritative reference for every URL and parameter.

## How the preview links are built

The [Web Previews plugin](https://www.datocms.com/plugins/i/datocms-plugin-web-previews) calls [`/api/preview-links`](src/app/api/preview-links/route.tsx) whenever you open a record, and shows the links it returns in the record sidebar. Which links you get depends on the record's status:

| Record status | What it means                             | Links returned                              |
| ------------- | ----------------------------------------- | ------------------------------------------- |
| `draft`       | Never published                           | **Draft version**                           |
| `published`   | No changes since the last publish         | **Published version**                       |
| `updated`     | Published, with changes not yet published | **Draft version** and **Published version** |

The plugin sends the endpoint only the _current_ version of the record, the one you're editing. That's all the **Draft version** link needs. For an `updated` record, though, the current version can disagree with what's live: if you changed a field the URL depends on (typically the slug), it gives you the new URL, while the published site still serves the old one.

For example, say you change a page's slug from `about` to `about-us` and don't publish yet. The draft is at `/real-time-updates/about-us`, but the published page is still at `/real-time-updates/about`. A **Published version** link built from the current version would point to `/real-time-updates/about-us` and end in a 404.

So, for `updated` records only, the endpoint also fetches the published version of the record from the Content Management API, and builds the **Published version** link from it:

```ts
const { data: publishedItem } = await client.items.rawFind<AnyModel>(item.id, {
  version: 'published',
});
```

Some details worth knowing:

- The request uses `DATOCMS_READONLY_API_TOKEN` and the environment the plugin is running in (`environmentId`), so it works in sandbox environments too.
- `draft` and `published` records don't trigger it: either there's no published version, or it matches the current one.
- If the request fails (for example, because `DATOCMS_READONLY_API_TOKEN` isn't set), the error is logged and the **Published version** link falls back to the current URL. You still get both links, but the published one may 404 if the slug changed.
- Both links go through `recordToWebsiteRoute()` in [`src/lib/datocms/recordInfo.ts`](src/lib/datocms/recordInfo.ts). When you add a model there, its preview links handle the `updated` case without further changes.

## Updating the GraphQL schema

When the DatoCMS schema, which includes various models and fields, undergoes any updates or modifications, it is essential to ensure that these changes are properly reflected in your local development environment. To accomplish this, you should locally run the following command:

```
npm run generate-schema
```

Executing this task will automatically update the `schema.graphql` file for you. This crucial step ensures that gql.tada will have access to the most current and accurate version of the GraphQL schema, allowing your application to function correctly with the latest data structures and relationships defined within your DatoCMS setup.

## Updating CMA types (Content Management API)

In addition to the GraphQL schema for content delivery, this project also provides type safety for the [Content Management API (CMA)](https://www.datocms.com/docs/content-management-api). This is useful when you need to programmatically create, update, or manage records.

When your DatoCMS schema changes, regenerate the CMA types by running:

```
npm run generate-cma-types
```

This command uses the [DatoCMS CLI](https://www.datocms.com/docs/cli) to generate TypeScript types in `src/lib/datocms/cma-types.ts` based on your project's schema. The generated types give you:

- **Full autocomplete** for record attributes in your IDE
- **Compile-time errors** when accessing non-existent fields
- **No manual type casts** when working with record properties

### End-to-end type safety

This starter kit provides complete type safety for both DatoCMS APIs:

| API               | Purpose                     | Type Generation              | Output File                    |
| ----------------- | --------------------------- | ---------------------------- | ------------------------------ |
| **CDA** (GraphQL) | Content delivery/fetching   | `npm run generate-schema`    | `schema.graphql`               |
| **CMA** (REST)    | Content management/creation | `npm run generate-cma-types` | `src/lib/datocms/cma-types.ts` |

Both commands are automatically run during `npm install` via the `prepare` script.

For more information, see the [Type-safe Development with TypeScript](https://www.datocms.com/docs/content-management-api/using-the-nodejs-clients#type-safe-development-with-typescript) documentation.

## Next.js 16

This starter kit uses Next.js 16, which includes React 19 and all the latest features and improvements from the Next.js ecosystem.

## <!--datocms-autoinclude-footer start-->

---

# What is DatoCMS?

<a href="https://www.datocms.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://www.datocms.com/brand/datocms-wordmark-white.svg"><img src="https://www.datocms.com/brand/datocms-wordmark-dark.svg" height="24" alt="DatoCMS"></picture></a>

[DatoCMS](https://www.datocms.com/) is a headless CMS for the modern web. Trusted by 25,000+ businesses, agencies, and individuals, it gives your team one place to manage content and ship it to any website, app, or device via API.

**New here?** [Get started](https://dashboard.datocms.com/signup) and read the [documentation](https://www.datocms.com/docs). Stuck? Ask the [community](https://community.datocms.com/). To see what’s new, read the [product updates](https://www.datocms.com/product-updates).

**Building with AI:** [agent skills](https://www.datocms.com/docs/agent-skills) turn coding assistants (Claude Code, Cursor) into expert DatoCMS developers, with full read and write access through the CLI. No local terminal? Use the [MCP server](https://www.datocms.com/docs/mcp-server).

**Talking to DatoCMS from code:**

- [Content Delivery API](https://www.datocms.com/docs/content-delivery-api) (CDA): the fast, read-only GraphQL API that your website or app uses to fetch published content.
- [Content Management API](https://www.datocms.com/docs/content-management-api) (CMA): the REST API that creates and updates content, models, and project settings, for scripts, migrations, and integrations.
- [CLI](https://www.datocms.com/docs/cli): the terminal tool for schema migrations, and for imports from Contentful and WordPress.

**Framework guides:** recipes that go from start to end for fetching content, rendering Structured Text, optimizing images and video, handling SEO, and setting up live preview with visual editing in [Next.js](https://www.datocms.com/docs/next-js), [Nuxt](https://www.datocms.com/docs/nuxt), [Svelte](https://www.datocms.com/docs/svelte), and [Astro](https://www.datocms.com/docs/astro).

**Want a head start?** Browse our [starter projects](https://www.datocms.com/starters): sites that are ready to deploy, for the popular frameworks.

<!--datocms-autoinclude-footer end-->
