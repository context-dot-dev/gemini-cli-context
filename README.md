# [![Context.dev Gemini CLI Extension](docs/assets/context-dev-gemini-cli.png)](https://www.context.dev/)

<p>
  <a href="https://link.context.dev/xgh"><picture>
    <source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Follow_us_on_X-000000.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=x">
    <img alt="Follow us on X" src="https://shieldcn.dev/badge/Follow_us_on_X-000000.svg?size=xs&amp;logoColor=fff&amp;logo=x">
  </picture></a>
  <a href="https://link.context.dev/linkedingh"><picture>
    <source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Follow_us_on_LinkedIn-0A66C2.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=ri:FaLinkedin">
    <img alt="Follow us on LinkedIn" src="https://shieldcn.dev/badge/Follow_us_on_LinkedIn-0A66C2.svg?size=xs&amp;logoColor=fff&amp;logo=ri:FaLinkedin">
  </picture></a>
  <a href="https://link.context.dev/contextgh"><picture>
    <source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Go_to_Context.dev-2563EB.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=data:image/svg%2Bxml;base64%2CPHN2ZyB2aWV3Qm94PSIwIDAgNzcyLjMyIDUzMS4yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODcuNTYsMEg3NDUuMjZBMjcuMDYsMjcuMDYsMCwwLDEsNzcyLjMyLDI3LjA2VjQ4NC43N0EyNy4wNiwyNy4wNiwwLDAsMSw3NDUuMjYsNTExLjgzSDI4NC41MUEyNC4wMSwyNC4wMSwwLDAsMSwyNjAuNSw0ODcuODJWMjcuMDZBMjcuMDYsMjcuMDYsMCwwLDEsMjg3LjU2LDBaTTI2MC41LDM1OC4yOGExNTMuNTUsMTUzLjU1LDAsMSwwLDMwNy4xLDBhMTUzLjU1LDE1My41NSwwLDEsMCwtMzA3LjEsMFoiLz48Y2lyY2xlIGN4PSIxNTMuNTUiIGN5PSIzNzcuNjQiIHI9IjE1My41NSIvPjwvc3ZnPg%3D%3D">
    <img alt="Go to Context.dev" src="https://shieldcn.dev/badge/Go_to_Context.dev-2563EB.svg?size=xs&amp;logoColor=fff&amp;logo=data:image/svg%2Bxml;base64%2CPHN2ZyB2aWV3Qm94PSIwIDAgNzcyLjMyIDUzMS4yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODcuNTYsMEg3NDUuMjZBMjcuMDYsMjcuMDYsMCwwLDEsNzcyLjMyLDI3LjA2VjQ4NC43N0EyNy4wNiwyNy4wNiwwLDAsMSw3NDUuMjYsNTExLjgzSDI4NC41MUEyNC4wMSwyNC4wMSwwLDAsMSwyNjAuNSw0ODcuODJWMjcuMDZBMjcuMDYsMjcuMDYsMCwwLDEsMjg3LjU2LDBaTTI2MC41LDM1OC4yOGExNTMuNTUsMTUzLjU1LDAsMSwwLDMwNy4xLDBhMTUzLjU1LDE1My41NSwwLDEsMCwtMzA3LjEsMFoiLz48Y2lyY2xlIGN4PSIxNTMuNTUiIGN5PSIzNzcuNjQiIHI9IjE1My41NSIvPjwvc3ZnPg%3D%3D">
  </picture></a>
</p>

The official [Context.dev](https://context.dev) extension for [Gemini CLI](https://github.com/google-gemini/gemini-cli). Search the web and read pages without signing in. Sign in to map a site, get cited answers, enrich a professional profile and check usage.

## Install

```bash
gemini extensions install https://github.com/context-dot-dev/gemini-cli-context --auto-update --consent
```

Start a new Gemini CLI session. Direct connections can use `search` and `scrape` before sign-in. To sign in through your browser, run this inside Gemini CLI.

```text
/mcp auth context
```

Refresh the tool list or restart Gemini CLI afterward. You do not need to paste an API key.

## Try it without signing in

Ask Gemini to read `https://www.sqlite.org/limits.html` and cite the section about the host parameter limit. Keyless web searches and Markdown or HTML reads are free and rate limited.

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
Use Context.dev to find three recent papers on retrieval evaluation. Cite the original publications.
```

```text
Use Context.dev to extract every pricing plan from https://context.dev/pricing as structured JSON.
```

```text
Use Context.dev to check my credit balance and next refill.
```

## What's included

The extension connects to `https://mcp.context.dev/mcp` with OAuth discovery and PKCE. Gemini keeps its usual tool confirmation controls.

| Tool | Purpose |
| --- | --- |
| `search` | Find web sources. Sign in to use the news, scholar, people or companies index. |
| `scrape` | Read public URLs. Sign in to request a screenshot, highlights, images or JSON extraction. |
| `enrich` | Match one person by work email, public profile URL or name with identifying details. |
| `map` | List URLs on a known domain. |
| `answer` | Get a researched answer with citations and optional source limits. |
| `usage` | Check the signed-in account's balance or history for free. |
| `feedback` | Send a report to Context only after you approve its contents and reference. |

Signed-in calls can use account credits. For site crawls, brand data, jobs, request logs and webhook history, see the [optional full profile](https://docs.context.dev/install-mcp#authentication-and-usage). The standard sign-in requests `api.read api.feedback`. An existing read-only grant keeps the six research and account tools. Job changes on the full profile require write access and explicit approval.

## Upgrading

On `MCP_UPGRADE_REQUIRED`, run `gemini extensions update gemini-cli-context`, reconnect and start a new session. Update any [saved tool filters](https://docs.context.dev/install-mcp#upgrade-an-existing-connection). A retired call uses no credits.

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
