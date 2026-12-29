import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class ValidateBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Validate a bulk transfer'

  static description = 'Starts an asynchronous validation run on a DRAFT bulk transfer: a funds and fee check and a USD valuation. Poll the bulk transfer until \`simulation.state\` leaves \`RUNNING\`. If it is \`COMPLETED\`, pass \`simulation.simulationId\` to submit. If it is \`FAILED\` or \`CANCELED\`, resolve the cause and validate again.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor. Only the user who created the bulk transfer can validate it.\n\nOperation ID: validateBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/validateBulkTransfer'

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
  static path = '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/validate'
  static operationId = 'validateBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["Location","X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(ValidateBulkTransfer)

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


    await this.confirmOrAbort('POST', '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/validate')

    const result = await this.makeRequest(
      'POST',
      '/v1/transfer_orchestrator/bulk_transfers/{bulkTransferId}/validate',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
