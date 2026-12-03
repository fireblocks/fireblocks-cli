import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetCantonActiveContracts extends FireblocksBaseCommand {
  static summary = 'Get active Canton contracts'

  static description = 'Reads the active contracts of a vault account\'s Canton wallet. The body mirrors Canton\'s \`POST /v2/state/active-contracts\` \`eventFormat\`, see https://cantonfoundation.mintlify.app/reference/json-api-reference/post-v2stateactive-contracts\n\n- \`filtersByParty\` must hold exactly one key, and it must be the vault account\'s own Canton party. Get it from the vault\'s Canton deposit address. \`filtersForAnyParty\`, \`activeAtOffset\` and paging are not supported.\n- \`cumulative\` holds 1 to 20 filters.\n- Template and interface ids are in package-name form, \`#package-name:Module:Entity\`.\n- The read is at the current ledger end. No ledger offset, \`hasMore\` or page token is returned.\n- At most 1000 contracts, about 3 MiB in total, are returned. There is no paging yet. When more than 1000 contracts match, or the matching contracts are larger than about 3 MiB in total, the answer is 400: narrow the filter.\n- A filter that names a template or interface id the ledger does not know is a 400: check the ids.\n- \`createArgument\` is free-form and depends on the template.\n\nOperation ID: getCantonActiveContracts\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Canton/getCantonActiveContracts'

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
  static path = '/v1/operations/canton/active_contracts'
  static operationId = 'getCantonActiveContracts'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetCantonActiveContracts)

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



    await this.confirmOrAbort('POST', '/v1/operations/canton/active_contracts')

    const result = await this.makeRequest(
      'POST',
      '/v1/operations/canton/active_contracts',
      {
        body,
        headers,
      },
    )

    return result
  }
}
