# Sendbird UIKit React tutorials

This repository contains the source code for the Sendbird UIKit React tutorials.

Each folder contains the source code for the tutorial at the specific stage. The `before` folder contains the source code before the tutorial, and the `after` folder contains the source code after the tutorial.

- [apply-brand-color](https://sendbird.com/docs/chat/uikit/v3/react/tutorial/apply-brand-color)
- [integrate-with-existing-app](https://sendbird.com/docs/chat/uikit/v3/react/tutorial/integrate-with-existing-app)

## Allow the tutorials to connect
New Sendbird applications block the following by default. These tutorials need them, so turn them on in a **test application**.

In the [Sendbird Dashboard](https://dashboard.sendbird.com), select your application, go to **Settings > Application > Security**, and change:

1. **Access token permission**: select **Read & Write**, so the tutorials can log in with only a user ID.
2. **Access control list**: turn on **Allow retrieving user list**, so the `apply-brand-color` tutorial can show users to invite. The `integrate-with-existing-app` tutorial doesn't need this.

Select **Save** in each section.

A user who has been issued a token always needs it, so log in with a user ID that has none.

> **Warning**: With these settings, anyone who has your application ID can log in as any user who has no token, and can list your users. Don't use them in production. Select **Deny login**, turn off **Allow retrieving user list**, and authenticate users with a token.

## Build with Claude Code or Codex

The [Sendbird Client Plugin](https://tools.docs.sendbird.com/plugins/client) is Sendbird's official plugin for Claude Code and Codex. It adds Sendbird Chat, UIKit, and Calls (1-to-1 voice and video calls) to iOS, Android, React, and React Native apps, writing code from Sendbird documentation and the Sendbird SDK installed in your project. Its source is at [sendbird/sendbird-client-plugin](https://github.com/sendbird/sendbird-client-plugin).

The [Sendbird CLI plugin](https://tools.docs.sendbird.com/plugins/cli) signs you in to Sendbird and manages your apps, users, and channels, and the Client Plugin can take the App ID from the app you choose there. The CLI plugin needs Node.js 22.23.4 or a later 22.x release, or 24.22.1 or a later 24.x release, and its setup installs the Sendbird CLI with npm if it is missing.

In Claude Code:

```bash
claude plugin marketplace add sendbird/sendbird-plugins
claude plugin install sendbird-client@sendbird
claude plugin install sendbird-cli@sendbird
```

Open this sample's folder in a new session and run `/sendbird-cli:sendbird-setup` to sign in and choose your app. Then ask for a feature, for example "restyle the channel list with our brand colors".

In Codex:

```bash
codex plugin marketplace add sendbird/sendbird-plugins
codex plugin add sendbird-client@sendbird
codex plugin add sendbird-cli@sendbird
```

Start a new session. When Codex shows **Hooks need review**, choose **Review hooks**, check what each hook runs, and press `t` to trust them. Then call `$sendbird-cli:sendbird-setup` in this sample's folder to sign in and choose your app, and ask for a feature, for example "restyle the channel list with our brand colors".

The Client Plugin runs local shell scripts as hooks. Review [What runs on your machine](https://github.com/sendbird/sendbird-client-plugin#what-runs-on-your-machine) before installing.

## Related resources
- [Sendbird UIKit React documentation](https://sendbird.com/docs/chat/uikit/v3/react/overview)
- [Sendbird UIKit React SDK](https://github.com/sendbird/sendbird-uikit-react)
