# Context.dev for Gemini CLI

The official [Context.dev](https://context.dev) extension for [Gemini CLI](https://github.com/google-gemini/gemini-cli). Give Gemini live web and document context through search, company news, scraping, crawling, structured extraction, document parsing, brand intelligence, screenshots, website monitoring, and large batch jobs.

## Install

```bash
gemini extensions install https://github.com/context-dot-dev/gemini-cli-context --auto-update --consent
```

Start a new Gemini CLI session after installation. The `web-search` and `web-scrape` tools work right away, before you sign in. Every other Context.dev tool needs you to sign in with your Context.dev account. When a tool asks for it, run this inside Gemini CLI to sign in through your browser:

```text
/mcp auth context
```

No API key needs to be copied into Gemini CLI.

## Try it without signing in

Before sign-in, `web-search` and `web-scrape` run keyless: no account, signup, or key. Keyless calls cover the basic options. Search returns result URLs, titles, and descriptions, and scrape returns a page's Markdown or HTML. Markdown content in search results, highlights, screenshots, structured extraction, browser actions, and every other tool need sign-in. Keyless calls are rate limited and never billed, and the limits can change. If one is refused, the error says why, and signing in with `/mcp auth context` removes the keyless limits.

For production use, anything beyond basic search and scrape, or higher volume, [create a free account](https://www.context.dev/signup) and sign in.

## Verify the installation

```bash
gemini extensions list
```

Inside Gemini CLI, `/mcp` should show the `context` server and its tools. `/skills list` should include the `context-dev` skill.

## Try it

The first prompt uses only web search and scrape, so it works before you sign in. The others need sign-in.

```text
Use Context.dev to find Stripe's latest official product announcements and cite the source URLs.
```

```text
Use Context.dev to turn this YouTube video into a timestamped transcript and summarize its main arguments: <youtube-url>
```

```text
Use Context.dev to extract every pricing plan from https://context.dev/pricing as structured JSON.
```

```text
Use Context.dev to retrieve the brand profile for linear.app, including its logo, colors, fonts, and social profiles.
```

## Included

- The production Context.dev MCP server at `https://mcp.context.dev/mcp`
- Keyless `web-search` and `web-scrape` before sign-in
- OAuth 2.1 sign-in with dynamic client registration and PKCE for every other tool
- An on-demand Gemini CLI skill that routes tasks to the smallest suitable Context.dev tool
- Live web search, company news, webpage and YouTube scraping, crawling, extraction, parsing, brand, screenshot, monitor, and batch workflows

Some Context.dev operations consume account credits. Gemini CLI keeps its normal confirmation controls for tool calls, and the extension does not mark the remote server as trusted.

## Local development

```bash
git clone https://github.com/context-dot-dev/gemini-cli-context.git
cd gemini-cli-context
npm ci
npm test
npm run validate
npm run test:live
gemini extensions link . --consent
```

Restart Gemini CLI after linking the extension. The first example prompt works right away. Use `/mcp auth context` to sign in before trying the others.

## Uninstall

```bash
gemini extensions uninstall gemini-cli-context
```

## Links

- [Context.dev documentation](https://docs.context.dev)
- [Context.dev API reference](https://docs.context.dev/llms.txt)
- [Gemini CLI extension documentation](https://github.com/google-gemini/gemini-cli/blob/main/docs/extensions/index.md)
- [Support](mailto:support@context.dev)

## License

MIT. See [LICENSE](LICENSE).
