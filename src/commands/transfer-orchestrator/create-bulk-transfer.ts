import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class CreateBulkTransfer extends FireblocksBaseCommand {
  static summary = 'Create a bulk transfer'

  static description = 'Creates a bulk transfer from a declaration and its transfer request rows, sent in one JSON body. The bulk transfer is created as a draft; poll Get a bulk transfer for its validation result. Nonfatal row errors are retained as invalid rows in the draft. If row validation or the source prevents creation, or the request is invalid (including a missing, invalid or unsupported \`schemaVersion\`), the endpoint returns HTTP 400 and nothing is created. Reusing a \`clientRequestId\` with the same content returns the existing bulk transfer; reusing it with different content returns HTTP 409.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: createBulkTransfer\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/createBulkTransfer'

  static enableJsonFlag = false

  static flags = {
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
  static path = '/v1/transfer_orchestrator/bulk_transfers'
  static operationId = 'createBulkTransfer'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(CreateBulkTransfer)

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



    await this.confirmOrAbort('POST', '/v1/transfer_orchestrator/bulk_transfers')

    const result = await this.makeRequest(
      'POST',
      '/v1/transfer_orchestrator/bulk_transfers',
      {
        body,
        headers,
      },
    )

    return result
  }
}
