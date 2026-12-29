import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class DeleteInvalidTransferRequest extends FireblocksBaseCommand {
  static summary = 'Delete an invalid transfer request'

  static description = 'Removes one transfer request that failed validation from a draft bulk transfer. Invalid transfer requests never block validate or submit; deleting them is cleanup.\nEndpoint Permissions: Owner, Admin, Signer, Non-Signing Admin, Editor.\n\nOperation ID: deleteInvalidTransferRequest\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Transfer%20Orchestrator/deleteInvalidTransferRequest'

  static enableJsonFlag = false

  static flags = {
    'transfer-request-id': Flags.string({
      description: 'The ID of the invalid transfer request, as returned by the invalid transfer requests list.',
      required: true,
    }),
    'expected-version': Flags.integer({
      description: 'The version of the invalid transfer request, as returned by the invalid transfer requests list. When sent and it does not match, the request fails with VERSION_MISMATCH.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'DELETE'
  static path = '/v1/transfer_orchestrator/invalid_transfer_requests/{transferRequestId}'
  static operationId = 'deleteInvalidTransferRequest'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(DeleteInvalidTransferRequest)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['transferRequestId'] = String(flags['transfer-request-id'])

    const queryParams: Record<string, string> = {}
    if (flags['expected-version'] !== undefined && flags['expected-version'] !== null) {
      queryParams['expectedVersion'] = String(flags['expected-version'])
    }

    await this.confirmOrAbort('DELETE', '/v1/transfer_orchestrator/invalid_transfer_requests/{transferRequestId}')

    const result = await this.makeRequest(
      'DELETE',
      '/v1/transfer_orchestrator/invalid_transfer_requests/{transferRequestId}',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
