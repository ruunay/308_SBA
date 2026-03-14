# Reflection — Dog Gallery Explorer

1) What I built (concise):

- A single-page JavaScript app that lists dog breeds (Dog API), displays a paginated gallery of images per-breed, and allows the user to "favorite" an image. Favoriting issues a POST to JSONPlaceholder and also saves the record to `localStorage` for local persistence.

2) How asynchronous code flows in the app (event-loop awareness):

- All network interactions use `fetch`, consumed with `async/await` which wraps Promises. When the user selects a breed, the app increments a request token and captures it locally for that operation. After the awaited fetch resolves, the handler checks the token against the latest value — if they differ the response is discarded. This prevents out-of-order rendering when multiple requests resolve in a different order than they were sent.
- UI controls are disabled while the primary fetch is in-flight to reduce duplicate requests and make ordering simpler for the user.

3) Principal async challenge and the fix:

- Challenge: If a user quickly selects several breeds, slower earlier requests may overwrite results from later requests (race condition).
- Fix: Implemented a monotonically increasing `requestToken` stored in `state.js`. Each fetch captures the token value; responses are applied only if the token still matches `state._requestToken` (i.e., it's the most recent request). This is simple and robust for single-resource fetching flows.

4) Error handling and graceful degradation:

- All `await` network calls are wrapped in `try/catch`. On failure the app shows friendly messages in `#status`, hides spinners, and re-enables controls.
- The favorite POST shows a success or failure message; favorites are also saved to `localStorage` when possible so the app still demonstrates persistence without server support.

5) What I would improve with more time:

- Add an on-screen favorites manager (view/export/delete).
- Replace JSONPlaceholder with a small server or use an API that supports authenticated favorites for true persistence.
- Add tests (unit for state functions, integration for UI flows) and accessibility improvements (focus management when opening/closing the modal).

6) Key lessons learned:

- Explicitly handling request ordering is essential in UIs that fire many async requests.
- Small state module boundaries (API / State / UI) reduce accidental shared-mutation bugs and make reasoning about async flows easier.
