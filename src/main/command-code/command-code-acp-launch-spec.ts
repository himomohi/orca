import { join } from 'node:path'
import { agentSessionSetupFor } from '../../shared/agent-session/lifecycle/launch/agent-session-setup-commands'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'

export const COMMAND_CODE_LAUNCH_SPEC: AcpLaunchSpec = {
  agent: 'command-code',
  command: 'command-code',
  args: () => ['acp'],
  env: { COMMANDCODE_SKIP_UPDATES: '1' },
  dialect: { permissionSessionModes: true },
  loginCommand: agentSessionSetupFor('command-code')?.loginCommand ?? [],
  // Command Code reads .commandcode under os.homedir() and has no separate account-home override.
  account: directoryAccountBinding(
    process.platform === 'win32' ? 'USERPROFILE' : 'HOME',
    (home) => home
  ),
  installDirectories: ({ homePath }) => [join(homePath, '.local', 'bin')],
  minimumVersions: ['1.74.0'],
  permissionModeConfig: {
    values: { ask: 'default', 'accept-edits': 'auto-accept', 'full-access': 'bypass' },
    reopenReportsEnforcedMode: true
  },
  // --list-models prints display aliases; only a live session reports the canonical ACP ids.
  modelDiscovery: { kind: 'unavailable', reason: 'Command Code reports ACP model IDs in the chat' },
  compaction: true,
  resumePreference: 'resume',
  keepsEverySession: true,
  transcriptImport: null,
  sessionHistory: {
    rowAgents: [],
    rowSessionId: (link) => link.handle.nativeId,
    parseResumeArgs: () => null
  }
}
