import { tmpdir } from 'node:os'
import { expect, it } from 'vitest'
import { COMMAND_CODE_LAUNCH_SPEC } from '../../command-code/command-code-acp-launch-spec'
import { FakeAcpChild } from '../process/testing/acp-scripted-connection.test-fixture'
import { applyAcpPermissionModeWithDeferral } from './acp-deferred-permission-mode'
import {
  acpRunningPermission,
  applyAcpHandshakePermissionMode,
  type LivePermissionSession
} from './acp-live-permission-mode'
import { AcpStructuredOptions } from './acp-structured-options'

it('keeps the restored permission until the separate mode RPC confirms a change', async () => {
  const spec = COMMAND_CODE_LAUNCH_SPEC
  const connection = new FakeAcpChild({ command: 'command-code', args: ['acp'] }, {})
  const { agent } = connection
  agent.on('initialize', (frame) =>
    agent.reply(frame, { protocolVersion: 1, agentCapabilities: { loadSession: true } })
  )
  agent.on('session/load', (frame) =>
    agent.reply(frame, {
      modes: {
        currentModeId: 'auto-accept',
        availableModes: [
          { id: 'auto-accept', name: 'Accept Edits' },
          { id: 'bypass', name: 'Bypass Permissions' }
        ]
      },
      configOptions: [
        { id: 'model', name: 'Model', type: 'select', currentValue: 'm', options: [] }
      ]
    })
  )
  agent.on('session/set_config_option', (frame) => agent.fail(frame, -32602, 'Unknown option'))
  agent.on('session/set_mode', (frame) => agent.fail(frame, -32602, 'Refused'))
  const options = new AcpStructuredOptions(spec.dialect)
  const child: LivePermissionSession = {
    spec,
    connection,
    options,
    permissionModes: spec.permissionModeConfig?.values,
    permission: 'accept-edits',
    launchArgsGrantFullAccess: false
  }
  try {
    const loaded = await connection.start({ cwd: tmpdir(), mcpServers: [], sessionId: 'existing' })
    options.adoptSession(loaded.response, 'loaded')
    await applyAcpHandshakePermissionMode({
      child,
      connection,
      options,
      agentName: 'Command Code',
      reopen: true,
      wanted: 'accept-edits',
      assertStarting: () => {}
    })
    expect(acpRunningPermission(child)).toBe('accept-edits')
    const grant = () =>
      applyAcpPermissionModeWithDeferral(child, 'full-access', { timeoutMs: 1_000 })
    await expect(grant()).rejects.toThrow('Refused')
    expect(acpRunningPermission(child)).toBe('accept-edits')

    agent.on('session/set_mode', (frame) => agent.reply(frame, {}))
    await grant()
    options.adoptConfigOptions([])
    expect(acpRunningPermission(child)).toBe('full-access')
    options.adoptCurrentMode('auto-accept')
    expect(acpRunningPermission(child)).toBe('accept-edits')
  } finally {
    await connection.close()
  }
})
