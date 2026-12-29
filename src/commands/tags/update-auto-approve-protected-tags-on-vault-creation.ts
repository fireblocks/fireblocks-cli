import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class UpdateAutoApproveProtectedTagsOnVaultCreation extends FireblocksBaseCommand {
  static summary = 'Update automatic approval of protected tags'

  static description = 'Sets whether protected tags attached during vault account creation are approved automatically. Enabling is a workspace configuration change, so it triggers a configuration change approval request, and the setting stays disabled until the quorum approves that request. Disabling applies immediately and cancels a pending enable request. Requires an admin user.\n\nOperation ID: updateAutoApproveProtectedTagsOnVaultCreation\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Tags/updateAutoApproveProtectedTagsOnVaultCreation'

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

  static method = 'PUT'
  static path = '/v1/tags_settings/auto_approve_protected_tags_on_vault_creation'
  static operationId = 'updateAutoApproveProtectedTagsOnVaultCreation'
  static isEa = true
  static responseHeaders: string[] = ["Location"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(UpdateAutoApproveProtectedTagsOnVaultCreation)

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



    await this.confirmOrAbort('PUT', '/v1/tags_settings/auto_approve_protected_tags_on_vault_creation')

    const result = await this.makeRequest(
      'PUT',
      '/v1/tags_settings/auto_approve_protected_tags_on_vault_creation',
      {
        body,
        headers,
      },
    )

    return result
  }
}
