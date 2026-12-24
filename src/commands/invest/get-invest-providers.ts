import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestProviders extends FireblocksBaseCommand {
  static summary = 'Get list of invest providers'

  static description = 'Returns the providers whose tokenized products are offered through Invest, with their onboarding and legal details.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestProviders\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestProviders'

  static enableJsonFlag = false

  static flags = {
    'page-cursor': Flags.string({
      description: 'Cursor for the next page of results. Send the \`next\` value from the previous response.',
    }),
    'page-size': Flags.integer({
      description: 'Number of items per page.',
      default: 25,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/providers'
  static operationId = 'getInvestProviders'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestProviders)


    const headers: Record<string, string> = {}


    const queryParams: Record<string, string> = {}
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/invest/providers',
      {
        headers,
        queryParams,
      },
    )

    return result
  }
}
