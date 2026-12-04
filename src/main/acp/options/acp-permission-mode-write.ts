import type { SetSessionConfigOptionResponse } from '../generated/acp-protocol.generated'
import type { AcpStructuredConnection } from '../process/acp-structured-connection'
import type { AcpStructuredOptions } from './acp-structured-options'

export async function writeAcpPermissionMode(
  connection: Pick<AcpStructuredConnection, 'setMode' | 'setConfigOption'>,
  options: AcpStructuredOptions,
  value: string,
  { assertStarting, timeoutMs }: { assertStarting?: () => void; timeoutMs?: number }
): Promise<void> {
  if (options.dialect.permissionSessionModes) {
    if (!connection.setMode || !options.offersPermissionSessionMode(value)) {
      throw new Error(`The session did not offer the ${value} permission mode`)
    }
    // set_mode acknowledges with {}. Adopt it in wire order with current_mode_update.
    await connection.setMode(
      value,
      undefined,
      () => {
        assertStarting?.()
        options.adoptCurrentMode(value)
      },
      timeoutMs
    )
    return
  }
  const configId = options.permissionConfigId()
  const accept = ({ configOptions }: SetSessionConfigOptionResponse): void => {
    assertStarting?.()
    if (configOptions.find((option) => option.id === configId)?.currentValue !== value) {
      throw new Error('Permission mode could not be confirmed')
    }
    options.adoptConfigOptions(configOptions)
  }
  const reply = await connection.setConfigOption(
    configId,
    value,
    undefined,
    assertStarting ? accept : undefined,
    timeoutMs
  )
  if (!assertStarting) {
    accept(reply)
  }
}
