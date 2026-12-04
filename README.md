# Command Code native chat

[Open the prepared pull request form](https://github.com/stablyai/orca/compare/main...himomohi:orca:feat/command-code-chat?expand=1&quick_pull=1&title=feat%28chat%29%3A%20support%20Command%20Code%20in%20native%20chat%20via%20ACP&body=%23%23%20ELI5%0A%0AOpen%20%2A%2ANew%20tab%20%E2%86%92%20Command%20Code%20%E2%86%92%20Launch%20chat%2A%2A%20to%20talk%20to%20the%20installed%20CLI%20in%20Orca%20and%20continue%20the%20same%20conversation%20after%20closing%20it.%0A%0A%23%23%20What%20changed%20and%20why%0A%0AStart%20%60command-code%20acp%60%20on%20the%20execution%20host%2C%20stream%20its%20replies%2C%20expose%20live%20model%20and%20effort%20choices%2C%20and%20resume%20the%20saved%20session.%20Read%20the%20separate%20ACP%20modes%20field%20and%20acknowledge%20permission%20changes%20through%20%60session%2Fset_mode%60.%20Ask%2C%20Accept%20edits%20and%20Full%20access%20match%20real%20Command%20Code%20behavior.%0A%0A%23%23%20Linked%20issue%0A%0AImplements%20native%20Chat%20in%20%2348332.%20Bots%20remain%20tracked%20there.%20Independent%20alternative%20to%20%2352561.%0A%0A%23%23%20Visual%20proof%0A%0A%7C%20Before%20%7C%20After%20%7C%0A%7C%20---%20%7C%20---%20%7C%0A%7C%20%21%5BTerminal%20action%5D%28https%3A%2F%2Fraw.githubusercontent.com%2Fhimomohi%2Forca%2Fff7f64669419a946176fe3acab065e605e47538c%2Fbefore.png%29%20%7C%20%21%5BChat%20and%20terminal%20actions%5D%28https%3A%2F%2Fraw.githubusercontent.com%2Fhimomohi%2Forca%2Fff7f64669419a946176fe3acab065e605e47538c%2Fafter.png%29%20%7C%0A%0A%23%23%20Testing%0A%0A-%20All%2032%20change%20checks%20and%20the%20Electron%20production%20build%20passed.%0A-%20Linux%2C%20real%20Command%20Code%201.94.0%2C%20real%20Orca%20chat%20host%20and%20SQL%20journal%2C%20loopback%20model%20responses.%20Two%20streamed%20turns%20across%20separate%20CLI%20processes%20retained%20the%20same%20session%20ID%2C%20earlier%20context%20and%20exactly%20two%20assistant%20replies.%0A-%20Confirmed%20three%20live%20permission%20modes%2C%20missing-login%20handling%20and%20desktop%20picker%20clicks.%20Exercised%20the%20ACP%201.74.0%20floor%20separately.%0A%0A%23%23%20Performance%20and%20risk%0A%0AOn-demand%20launch.%20A%20rejected%20permission%20change%20retains%20the%20earlier%20mode.%20A%20revert%20removes%20this%20registration.%0A%0A%23%23%20AI%20disclosure%20and%20review%0A%0AImplemented%20with%20OpenAI%20Codex.%20Reviewed%20mode%20ordering%2C%20restart%20behavior%2C%20host-side%20command%20resolution%20and%20desktop%2Fmobile%20routing.%20No%20new%20credential%20storage%20or%20dependency.%0A%0A%5BFull%20test%20notes%20and%20platform%20coverage%5D%28https%3A%2F%2Fgithub.com%2Fhimomohi%2Forca%2Fblob%2Fe10f0e3c2f204e2cb9846bf6864f9fdde94046ab%2FREADME.md%23testing%29)

## ELI5

Choose **Command Code → Launch chat** in the New tab menu to talk to Command Code inside Orca. You can close the chat and continue the same conversation later.

## What changed

Orca already detected Command Code and could open its terminal. This adds a native chat using the installed `command-code acp` process. The chat streams replies, uses the agent's live model and effort choices, and resumes the saved provider session. Hosts can use the existing Command Code login.

## Why

Command Code reports permissions through ACP's `modes` field and accepts changes through `session/set_mode`. Its acknowledgments contain no options. The adapter reads the reported mode on reopen and adopts an acknowledged change in wire order, so a later update from the agent takes effect. The picker offers Ask, Accept edits and Full access. Command Code's `dont-ask` denies unapproved actions, so it does not implement Orca's “Approve for me” choice.

## Linked issue

Implements the native Chat portion of #48332. Bot preamble delivery is tracked by the same issue. This is an independent, chat-only implementation alongside #52561.

## Visual proof

The same detected CLI and terminal preference were used for both captures. The production picker gained **Launch chat** and its existing **Launch terminal** action still selected the terminal.

| Before | After |
| --- | --- |
| ![Command Code picker with Launch terminal](https://raw.githubusercontent.com/himomohi/orca/ff7f64669419a946176fe3acab065e605e47538c/before.png) | ![Command Code picker with Launch chat and Launch terminal](https://raw.githubusercontent.com/himomohi/orca/ff7f64669419a946176fe3acab065e605e47538c/after.png) |

## Testing

- [x] Linux runtime smoke with the published `command-code@1.94.0`, Orca's structured chat host, and its SQL journal. A loopback inference fixture supplied deterministic responses without a paid account. Each reply arrived in two chunks. After Orca released the first process, a new PID resumed the same provider session, sent the earlier exchange as context, and wrote exactly one new assistant reply.
- [x] The running CLI confirmed Accept edits → Full access → Ask. A fresh signed-out home returned the expected ACP authentication error. The regression test exercises a refused elevation, an acknowledged change, a model-options refresh and an agent-initiated downgrade.
- [x] Command Code 1.74.0, the first ACP release, also completed two turns across a process restart with Orca's ACP decoder. The isolated 1.74.0 test used its release-era `@opentelemetry/semantic-conventions@1.43.0` because its current transitive dependency breaks that old CLI before startup. The 1.94.0 install needed no workaround.
- [x] Headless Chromium drove Orca's production picker and clicked both the original terminal action and the new chat action. The desktop and mobile routing checks covered a capable host and fallback to the terminal on an older paired host.
- [x] `pnpm check:changed --maxWorkers=1` passed all 32 selected checks on commit `4c7e77fd`, including affected unit tests, four TypeScript projects, formatting and lint.
- [x] `pnpm run build:electron-vite` built main, preload and renderer and verified the sandbox preload.

To reproduce interactively, install Command Code, run `command-code login`, and select **New tab → Command Code → Launch chat**. Send a message, reopen the conversation and send a follow-up that refers to the first answer.

## Performance

The agent starts on demand. Opening the picker does not create a Command Code session just to list models. Models and effort choices come from the live session.

## Risk

The main risk is showing an elevation the CLI refused. The new permission path requires an advertised mode and a successful response. A plain revert removes the provider registration. Existing conversations remain in Command Code's own store.

## AI disclosure

Implemented and tested with OpenAI Codex.

## Review

Reviewed command resolution, native permission changes, cold and kept-session reattachment, and event ordering. The launcher uses Orca's existing process wrapper and the `command-code` executable on the execution host, including on Windows, where `cmd` has another meaning. Linux ran the live CLI and desktop build. macOS, Windows, and an actual SSH host were reviewed at the routing and process-contract level. The change adds no credential storage, schema migration or runtime dependency.

## Agent skill upstream boundary

- [x] This change copies no upstream skill-installer code or data.

## Notes

Bot selection and importing existing terminal transcripts are outside this chat integration.
