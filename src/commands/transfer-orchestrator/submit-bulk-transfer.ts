import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class SubmitBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Submit a bulk transfer'

  static description = 'Submits a draft bulk transfer for execution. \`expectedSimulationId\` must be the ID of the bulk transfer\'s latest completed validation run, and the bulk transfer must not have changed since that run. Only the user who created the bulk transfer can submit it. Execution continues asynchronously; poll Get a bulk transfer for its progress. Reusing a \`clientRequestId\` with the same \`expectedSimulationId\` returns the current bulk transfer; reusing it with a different one returns HTTP 409. An incompatible bulk transfer state or stale validation run also returns HTTP 409.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: submitBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/submitBulkTransfer'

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

  static method = 'POST'
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/submit'
  static operationId = 'submitBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["Location","X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(SubmitBulkTransfer)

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
    if (flags['idempotency-key']) {
      headers['Idempotency-Key'] = flags['idempotency-key']
    }

    const pathParams: Record<string, string> = {}
    pathParams['bulkTransferId'] = String(flags['bulk-transfer-id'])


    await this.confirmOrAbort('POST', '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/submit')

    const result = await this.makeRequest(
      'POST',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/submit',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
