# Deep Dive: Gemini CLI OAuth Implementation in OpenClaw

This document explains how OpenClaw implements OAuth authentication for the Gemini CLI (Google Code Assist) provider, allowing developers to replicate this flow in their own applications.

## 1. Credential Extraction ("The Hijack")

Instead of requiring a dedicated Google Cloud project for the OAuth application, OpenClaw extracts the `clientId` and `clientSecret` from the official **Gemini CLI** installation.

### Implementation Logic:
1. **Locate Binary**: Find the `gemini` executable in the system `PATH`.
2. **Resolve Path**: Follow symlinks to the actual installation directory.
3. **Find Source**: Look for `node_modules/@google/gemini-cli-core/dist/src/code_assist/oauth2.js`.
4. **Regex Extraction**:
   - **Client ID**: `(\d+-[a-z0-9]+\.apps\.googleusercontent\.com)`
   - **Client Secret**: `(GOCSPX-[A-Za-z0-9_-]+)`

This allows your app to "impersonate" the official CLI, benefiting from its pre-configured OAuth consent screen and scopes.

## 2. OAuth 2.0 Flow with PKCE

OpenClaw uses **Proof Key for Code Exchange (PKCE)** to secure the flow.

### Configuration:
- **Auth URL**: `https://accounts.google.com/o/oauth2/v2/auth`
- **Token URL**: `https://oauth2.googleapis.com/token`
- **Redirect URI**: `http://localhost:8085/oauth2callback`
- **Scopes**:
  - `https://www.googleapis.com/auth/cloud-platform`
  - `https://www.googleapis.com/auth/userinfo.email`
  - `https://www.googleapis.com/auth/userinfo.profile`

### Steps:
1. Generate a random `code_verifier`.
2. Create a `code_challenge` (SHA256 hash of verifier, base64url encoded).
3. Redirect the user to the Auth URL with `code_challenge` and `code_challenge_method=S256`.

## 3. Callback Handling

OpenClaw implements two modes for capturing the authorization code:

- **Automatic**: Starts a local `node:http` server on port 8085. It listens for the redirect, extracts the `code` and `state`, and then closes the server.
- **Manual (Fallback)**: If the local server fails or the environment is remote (VPS/WSL2), it prompts the user to manually paste the redirect URL. It then parses the URL to extract the code.

## 4. Project Discovery & Onboarding

Using Gemini requires a Google Cloud `projectId`. OpenClaw discovers this automatically after the user logs in.

### API Interaction:
1. **Load State**: `POST https://cloudcode-pa.googleapis.com/v1internal:loadCodeAssist`
   - Returns the current user's tier and existing project (if any).
2. **Onboard User**: `POST https://cloudcode-pa.googleapis.com/v1internal:onboardUser`
   - If no project exists, this call initiates the provisioning of the Gemini environment for the user.
3. **Polling**: The onboarding is an asynchronous operation. OpenClaw polls the operation status until `done: true` is returned.
4. **Result**: The final response contains the `projectId` required for Gemini API calls.

## 5. Technical Stack
- **Node.js Built-ins**: `node:crypto` (for PKCE), `node:http` (for callback server), `node:fs` (for extraction).
- **Fetch API**: For all Google API communication.
- **Headers**: Uses `X-Goog-Api-Client: gl-node/openclaw` and specific `User-Agent` strings to match Google's expectations.
