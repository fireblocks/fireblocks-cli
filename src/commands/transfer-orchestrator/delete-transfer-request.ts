import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class DeleteTransferRequest extends FireblocksBaseCommand {
  static summary = 'Delete a transfer request from a draft bulk transfer'

  static description = 'Removes one valid transfer request from a bulk transfer in the DRAFT phase. The draft\'s validation result is cleared, so validate the bulk transfer again before submitting it.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: deleteTransferRequest\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/deleteTransferRequest'

  static enableJsonFlag = false

  static flags = {
    'transfer-request-id': Flags.string({
      description: 'The ID of the transfer request to delete.',
      required: true,
    }),
    'expected-version': Flags.integer({
      description: 'The transfer request\'s current version. When provided, the delete fails with 409 if the transfer request has changed since.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'DELETE'
  static path = '/v1/transfer_orchestrator/transfer_requests/{transferRequestId}'
  static operationId = 'deleteTransferRequest'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(DeleteTransferRequest)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['transferRequestId'] = String(flags['transfer-request-id'])

    const queryParams: Record<string, string> = {}
    if (flags['expected-version'] !== undefined && flags['expected-version'] !== null) {
      queryParams['expectedVersion'] = String(flags['expected-version'])
    }

    await this.confirmOrAbort('DELETE', '/v1/transfer_orchestrator/transfer_requests/{transferRequestId}')

    const result = await this.makeRequest(
      'DELETE',
      '/v1/transfer_orchestrator/transfer_requests/{transferRequestId}',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
