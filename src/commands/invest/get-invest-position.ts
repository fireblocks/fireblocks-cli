import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestPosition extends FireblocksBaseCommand {
  static summary = 'Get an invest position'

  static description = 'Returns one position.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestPosition\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestPosition'

  static enableJsonFlag = false

  static flags = {
    'position-id': Flags.string({
      description: 'Identifier of the position.',
      required: true,
    }),
    'as-of': Flags.string({
      description: 'ISO 8601 time. Describes the position as it stood at that time instead of now.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/positions/{positionId}'
  static operationId = 'getInvestPosition'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestPosition)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['positionId'] = String(flags['position-id'])

    const queryParams: Record<string, string> = {}
    if (flags['as-of'] !== undefined && flags['as-of'] !== null) {
      queryParams['asOf'] = String(flags['as-of'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/invest/positions/{positionId}',
      {
        headers,
        pathParams,
        queryParams,
      },
    )

    return result
  }
}
