import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class CreateCantonCall extends FireblocksBaseCommand {
  static summary = 'Make a Canton call'

  static description = 'Submits a Canton call from a vault account\'s Canton wallet. \`type\` selects the call and the shape of \`payload\`.\n\n**Generic calls (\`GENERIC_CANTON_CALL\`).** \`payload.commands\` is a Canton JSON Ledger API \`JsCommands\` object with exactly one \`CreateCommand\` or \`ExerciseCommand\`. Fireblocks does not interpret the template arguments and applies no DTCC or Tradeweb defaults.\n- Send \`Numeric\` and \`Int64\` values as JSON strings. A JSON number is read as a floating-point number, so a decimal can be rounded without any error. A number that is not finite, or an integer above 9007199254740991, is a 400.\n- \`actAs\` is optional. When present it must be exactly the Canton party of the vault account that signs. \`readAs\` may be absent, empty, or only that party. Anything else is a 400, and no transaction is created.\n- Fireblocks sets \`userId\`, \`synchronizerId\`, \`submissionId\` and the deduplication period; sending any of them is a 400. \`minLedgerTimeAbs\` and \`minLedgerTimeRel\` are passed on.\n- \`workflowId\` is not supported. A non-empty \`workflowId\` is a 400 with "workflowId is not supported for generic Canton calls: they are externally signed, and the Canton Ledger API has no workflow id for externally signed commands". Absent, \`null\` or \`""\` means not set. Other \`JsCommands\` fields that Fireblocks does not use, such as \`transactionFormat\`, are accepted and not sent to the ledger.\n- Fields next to \`payload\` at the top level of the request body are dropped.\n- \`Idempotency-Key\` is not an exactly-once guarantee. If you send no \`commandId\`, Fireblocks makes a new one for every call, so a retry is a second transaction. If you send the same \`commandId\` again, the ledger refuses the repeat for its configured maximum deduplication window. That window is set on the ledger and is usually much longer than a few seconds. Use a new \`commandId\` and a new key for each new call.\n- \`201\` means the call was accepted for approval and signing, not that it is on the ledger.\n\nOperation ID: createCantonCall\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Canton/createCantonCall'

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
  static path = '/v1/operations/canton/calls'
  static operationId = 'createCantonCall'
  static isEa = true
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(CreateCantonCall)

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



    await this.confirmOrAbort('POST', '/v1/operations/canton/calls')

    const result = await this.makeRequest(
      'POST',
      '/v1/operations/canton/calls',
      {
        body,
        headers,
      },
    )

    return result
  }
}
