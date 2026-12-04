# Command Code native chat

[Open the prepared pull request form](https://github.com/stablyai/orca/compare/main...himomohi:orca:feat/command-code-chat?expand=1&quick_pull=1&title=feat%28chat%29%3A%20support%20Command%20Code%20in%20native%20chat%20via%20ACP&body=%23%23%20ELI5%0A%0AChoose%20%2A%2ACommand%20Code%20%E2%86%92%20Launch%20chat%2A%2A%20in%20the%20New%20tab%20menu%20to%20talk%20to%20Command%20Code%20inside%20Orca.%20You%20can%20close%20the%20chat%20and%20continue%20the%20same%20conversation%20later.%0A%0A%23%23%20What%20changed%0A%0AOrca%20already%20detected%20Command%20Code%20and%20could%20open%20its%20terminal.%20This%20adds%20a%20native%20chat%20using%20the%20installed%20%60command-code%20acp%60%20process.%20The%20chat%20streams%20replies%2C%20uses%20the%20agent%27s%20live%20model%20and%20effort%20choices%2C%20and%20resumes%20the%20saved%20provider%20session.%20Hosts%20can%20use%20the%20existing%20Command%20Code%20login.%0A%0A%23%23%20Why%0A%0ACommand%20Code%20reports%20permissions%20through%20ACP%27s%20%60modes%60%20field%20and%20accepts%20changes%20through%20%60session%2Fset_mode%60.%20Its%20acknowledgments%20contain%20no%20options.%20The%20adapter%20reads%20the%20reported%20mode%20on%20reopen%20and%20adopts%20an%20acknowledged%20change%20in%20wire%20order%2C%20so%20a%20later%20update%20from%20the%20agent%20takes%20effect.%20The%20picker%20offers%20Ask%2C%20Accept%20edits%20and%20Full%20access.%20Command%20Code%27s%20%60dont-ask%60%20denies%20unapproved%20actions%2C%20so%20it%20does%20not%20implement%20Orca%27s%20%E2%80%9CApprove%20for%20me%E2%80%9D%20choice.%0A%0A%23%23%20Linked%20issue%0A%0AImplements%20the%20native%20Chat%20portion%20of%20%2348332.%20Bot%20preamble%20delivery%20is%20tracked%20by%20the%20same%20issue.%20This%20is%20an%20independent%2C%20chat-only%20implementation%20alongside%20%2352561.%0A%0A%23%23%20Visual%20proof%0A%0AThe%20same%20detected%20CLI%20and%20terminal%20preference%20were%20used%20for%20both%20captures.%20The%20production%20picker%20gained%20%2A%2ALaunch%20chat%2A%2A%20and%20its%20existing%20%2A%2ALaunch%20terminal%2A%2A%20action%20still%20selected%20the%20terminal.%0A%0A%7C%20Before%20%7C%20After%20%7C%0A%7C%20---%20%7C%20---%20%7C%0A%7C%20%21%5BCommand%20Code%20picker%20with%20Launch%20terminal%5D%28https%3A%2F%2Fraw.githubusercontent.com%2Fhimomohi%2Forca%2Fff7f64669419a946176fe3acab065e605e47538c%2Fbefore.png%29%20%7C%20%21%5BCommand%20Code%20picker%20with%20Launch%20chat%20and%20Launch%20terminal%5D%28https%3A%2F%2Fraw.githubusercontent.com%2Fhimomohi%2Forca%2Fff7f64669419a946176fe3acab065e605e47538c%2Fafter.png%29%20%7C%0A%0A%23%23%20Testing%0A%0A-%20%5Bx%5D%20Linux%20runtime%20smoke%20with%20the%20published%20%60command-code%401.94.0%60%2C%20Orca%27s%20structured%20chat%20host%2C%20and%20its%20SQL%20journal.%20A%20loopback%20inference%20fixture%20supplied%20deterministic%20responses%20without%20a%20paid%20account.%20Each%20reply%20arrived%20in%20two%20chunks.%20After%20Orca%20released%20the%20first%20process%2C%20a%20new%20PID%20resumed%20the%20same%20provider%20session%2C%20sent%20the%20earlier%20exchange%20as%20context%2C%20and%20wrote%20exactly%20one%20new%20assistant%20reply.%0A-%20%5Bx%5D%20The%20running%20CLI%20confirmed%20Accept%20edits%20%E2%86%92%20Full%20access%20%E2%86%92%20Ask.%20A%20fresh%20signed-out%20home%20returned%20the%20expected%20ACP%20authentication%20error.%20The%20regression%20test%20exercises%20a%20refused%20elevation%2C%20an%20acknowledged%20change%2C%20a%20model-options%20refresh%20and%20an%20agent-initiated%20downgrade.%0A-%20%5Bx%5D%20Command%20Code%201.74.0%2C%20the%20first%20ACP%20release%2C%20also%20completed%20two%20turns%20across%20a%20process%20restart%20with%20Orca%27s%20ACP%20decoder.%20The%20isolated%201.74.0%20test%20used%20its%20release-era%20%60%40opentelemetry%2Fsemantic-conventions%401.43.0%60%20because%20its%20current%20transitive%20dependency%20breaks%20that%20old%20CLI%20before%20startup.%20The%201.94.0%20install%20needed%20no%20workaround.%0A-%20%5Bx%5D%20Headless%20Chromium%20drove%20Orca%27s%20production%20picker%20and%20clicked%20both%20the%20original%20terminal%20action%20and%20the%20new%20chat%20action.%20The%20desktop%20and%20mobile%20routing%20checks%20covered%20a%20capable%20host%20and%20fallback%20to%20the%20terminal%20on%20an%20older%20paired%20host.%0A-%20%5Bx%5D%20%60pnpm%20check%3Achanged%20--maxWorkers%3D1%60%20passed%20all%2032%20selected%20checks%20on%20commit%20%604c7e77fd%60%2C%20including%20affected%20unit%20tests%2C%20four%20TypeScript%20projects%2C%20formatting%20and%20lint.%0A-%20%5Bx%5D%20%60pnpm%20run%20build%3Aelectron-vite%60%20built%20main%2C%20preload%20and%20renderer%20and%20verified%20the%20sandbox%20preload.%0A%0ATo%20reproduce%20interactively%2C%20install%20Command%20Code%2C%20run%20%60command-code%20login%60%2C%20and%20select%20%2A%2ANew%20tab%20%E2%86%92%20Command%20Code%20%E2%86%92%20Launch%20chat%2A%2A.%20Send%20a%20message%2C%20reopen%20the%20conversation%20and%20send%20a%20follow-up%20that%20refers%20to%20the%20first%20answer.%0A%0A%23%23%20Performance%0A%0AThe%20agent%20starts%20on%20demand.%20Opening%20the%20picker%20does%20not%20create%20a%20Command%20Code%20session%20just%20to%20list%20models.%20Models%20and%20effort%20choices%20come%20from%20the%20live%20session.%0A%0A%23%23%20Risk%0A%0AThe%20main%20risk%20is%20showing%20an%20elevation%20the%20CLI%20refused.%20The%20new%20permission%20path%20requires%20an%20advertised%20mode%20and%20a%20successful%20response.%20A%20plain%20revert%20removes%20the%20provider%20registration.%20Existing%20conversations%20remain%20in%20Command%20Code%27s%20own%20store.%0A%0A%23%23%20AI%20disclosure%0A%0AImplemented%20and%20tested%20with%20OpenAI%20Codex.%0A%0A%23%23%20Review%0A%0AReviewed%20command%20resolution%2C%20native%20permission%20changes%2C%20cold%20and%20kept-session%20reattachment%2C%20and%20event%20ordering.%20The%20launcher%20uses%20Orca%27s%20existing%20process%20wrapper%20and%20the%20%60command-code%60%20executable%20on%20the%20execution%20host%2C%20including%20on%20Windows%2C%20where%20%60cmd%60%20has%20another%20meaning.%20Linux%20ran%20the%20live%20CLI%20and%20desktop%20build.%20macOS%2C%20Windows%2C%20and%20an%20actual%20SSH%20host%20were%20reviewed%20at%20the%20routing%20and%20process-contract%20level.%20The%20change%20adds%20no%20credential%20storage%2C%20schema%20migration%20or%20runtime%20dependency.%0A%0A%23%23%20Agent%20skill%20upstream%20boundary%0A%0A-%20%5Bx%5D%20This%20change%20copies%20no%20upstream%20skill-installer%20code%20or%20data.%0A%0A%23%23%20Notes%0A%0ABot%20selection%20and%20importing%20existing%20terminal%20transcripts%20are%20outside%20this%20chat%20integration.%0A)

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
