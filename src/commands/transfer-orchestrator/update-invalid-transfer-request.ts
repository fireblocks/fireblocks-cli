import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class UpdateInvalidTransferRequest extends FireblocksBaseCommand {
  static summary = 'Fix an invalid transfer request'

  static description = 'Edits one invalid row of a draft bulk transfer and validates it again. Omitted fields keep their current values. If the row now passes, it moves to the valid transfer requests with the same ID and the bulk transfer\'s validation run is cleared; edit it afterwards with the transfer request endpoint, as this one then returns 404 for it. If it still fails, it stays invalid with its new validation issues and the call still succeeds.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: updateInvalidTransferRequest\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/updateInvalidTransferRequest'

  static enableJsonFlag = false

  static flags = {
    'transfer-request-id': Flags.string({
      description: 'The ID of the invalid transfer request.',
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
  static path = '/v1/transfer_orchestrator/invalid_transfer_requests/{transferRequestId}'
  static operationId = 'updateInvalidTransferRequest'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(UpdateInvalidTransferRequest)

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


    await this.confirmOrAbort('PATCH', '/v1/transfer_orchestrator/invalid_transfer_requests/{transferRequestId}')

    const result = await this.makeRequest(
      'PATCH',
      '/v1/transfer_orchestrator/invalid_transfer_requests/{transferRequestId}',
      {
        body,
        headers,
        pathParams,
      },
    )

    return result
  }
}
