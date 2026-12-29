import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class UpdateBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Change the source of a draft bulk transfer'

  static description = 'Replaces the source (vault account or wallet pool) of a bulk transfer in the DRAFT phase and returns the updated bulk transfer. Sending the current source is a no-op. A different source clears the simulation, so the bulk transfer must be validated again before submit, and bumps the version of every valid transfer request.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: updateBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/updateBulkTransfer'

  static enableJsonFlag = false

  static flags = {
    'bulk-transfer-id': Flags.string({
      description: 'The ID of the bulk transfer.',
      required: true,
    }),
    data: Flags.string({
      description: 'JSON request body',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'PATCH'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}'
  static operationId = 'updateBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(UpdateBulkTransfer)

    let body: Record<string, unknown> | undefined
    if (flags.data) {
      try {
        const parsed = JSON.parse(flags.data)
        if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
          this.error('--data must be a JSON object (e.g., \'{"key": "value"}\')')
        }
        body = parsed as Record<string, unknown>
      } catch {
        this.error('Invalid JSON in --data flag. Ensure the value is valid JSON.')
      }
    }

    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])


    await this.confirmOrAbort('PATCH', '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}')

    const result = await this.makeRequest(
      'PATCH',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
