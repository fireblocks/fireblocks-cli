import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetCosignerVersion extends FireblocksBaseCommand {
  static summary = 'Get cosigner version'

  static description = 'Get the version a cosigner runs, whether a newer version is available, and the installer of the newest version.\n\`current\` is \`null\` when the version the cosigner runs is not known, for example when it has not reported one yet.\nTo find out whether a cosigner is up to date, check that \`upgradeAvailable\` is \`false\`; \`null\` means that it cannot be told.\nVersions are compared by name, as numbers: \`2026.10.31\` is newer than \`2026.9.16\`, and any date-named version is newer than a plain version number such as \`3.7.1\`. \`upgradeAvailable\` is \`true\` only when the name of \`latest\` is newer than the name of \`current\`.\nEndpoint Permission: Owner, Admin, Non-Signing Admin.\n\nOperation ID: getCosignerVersion\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Cosigners/getCosignerVersion'

  static enableJsonFlag = false

  static flags = {
    'cosigner-id': Flags.string({
      description: 'The unique identifier of the cosigner',
      required: true,
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/cosigners/{cosignerId}/version'
  static operationId = 'getCosignerVersion'
  static isEa = false
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetCosignerVersion)


    const headers: Record<string, string> = {}

    const pathParams: Record<string, string> = {}
    pathParams['cosignerId'] = String(flags['cosigner-id'])


    const result = await this.makeRequest(
      'GET',
      '/v1/cosigners/{cosignerId}/version',
      {
        headers,
        pathParams,
      },
    )

    return result
  }
}
