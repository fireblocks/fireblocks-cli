import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetTagsSettings extends FireblocksBaseCommand {
  static summary = 'Get workspace tag settings'

  static description = 'Returns the effective workspace tag settings. A pending enable request does not change the effective setting. Available to all user roles, including viewers.\n\nOperation ID: getTagsSettings\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Tags/getTagsSettings'

  static enableJsonFlag = false

  static flags = {
  }

  static method = 'GET'
  static path = '/v1/tags_settings'
  static operationId = 'getTagsSettings'
  static isEa = true

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetTagsSettings)


    const headers: Record<string, string> = {}



    const result = await this.makeRequest(
      'GET',
      '/v1/tags_settings',
      {
        headers,
      },
    )

    return result
  }
}
