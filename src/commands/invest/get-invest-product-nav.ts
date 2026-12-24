import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetInvestProductNav extends FireblocksBaseCommand {
  static summary = 'Get the latest net asset value of an invest product'

  static description = 'Returns the latest net asset value and performance snapshot of a product.\n\nThe workspace must have accepted the Fireblocks Invest terms and conditions in the Fireblocks Console. Until it does, the request is refused with a 403 and error code 3149.\n\nOperation ID: getInvestProductNav\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Invest/getInvestProductNav'

  static enableJsonFlag = false

  static flags = {
    'product-id': Flags.string({
      description: 'Identifier of the product.',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/invest/products/{productId}/nav'
  static operationId = 'getInvestProductNav'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetInvestProductNav)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['productId'] = String(flags['product-id'])


    const result = await this.makeRequest(
      'GET',
      '/v1/invest/products/{productId}/nav',
      {
        headers,
        pathParams,
      },
    )

    return result
  }
}
