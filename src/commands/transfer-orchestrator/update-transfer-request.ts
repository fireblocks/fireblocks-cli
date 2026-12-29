import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class UpdateTransferRequest extends FireblocksBaseCommand {
  static summary = 'Update a transfer request'

  static description = 'Updates a valid transfer request of a draft bulk transfer. Fields that are not sent keep their current values, and the merged transfer request is validated again with the same rules as create. An update that would make the transfer request invalid is rejected and nothing is written. A successful update clears the bulk transfer\'s validation result, so validate the bulk transfer again before submitting it. The customer reference cannot be updated.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: updateTransferRequest\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/updateTransferRequest'

  static enableJsonFlag = false

  static flags = {
    'transfer-request-id': Flags.string({
      description: 'The ID of the transfer request.',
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
  static path = '/v1/transfer_orchestrator/transfer_requests/{transferRequestId}'
  static operationId = 'updateTransferRequest'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(UpdateTransferRequest)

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
    pathParams['transferRequestId'] = String(flags['transfer-request-id'])


    await this.confirmOrAbort('PATCH', '/v1/transfer_orchestrator/transfer_requests/{transferRequestId}')

    const result = await this.makeRequest(
      'PATCH',
      '/v1/transfer_orchestrator/transfer_requests/{transferRequestId}',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
