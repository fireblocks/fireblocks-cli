import {Flags} from '@oclif/core'
import {FireblocksBaseCommand} from '../../lib/base-command.js'

export default class GetLinkedTokens extends FireblocksBaseCommand {
  static summary = 'List all linked tokens'

  static description = 'Return all linked tokens (paginated).\n\n## Finding the token link ID for a contract\n\nThe \`/tokenization\` endpoints identify a token by its token link ID (\`{id}\`). If you only have the base asset ID and contract address used by the deprecated \`/onchain_data\` endpoints, find the ID as follows:\n\n1. Call this endpoint with \`baseAssetId\` set to the base asset ID and \`search\` set to the contract address, for example \`GET /v1/tokenization/tokens?baseAssetId=ETH&search=0xC2c4e1Db41F0bB97996D0eD0542D2170d146FB66\`. Keep only items whose \`tokenMetadata.contractAddress\` equals the address, compared by the blockchain\'s address rules: case-insensitively for EVM blockchains, where letter case is only a checksum, and exactly (case-sensitive) for blockchains with case-sensitive addresses, such as Solana. The \`search\` filter itself ignores case, so on those blockchains it can also return addresses that differ only by case. The address match is applied to each page after it is fetched, so a page can be empty or partial while more results remain: keep requesting pages with \`pageCursor\` set to \`next\` until \`next\` is null. If exactly one item remains, use its \`id\`; the \`baseAssetId\` filter already confirms its blockchain.\n2. If nothing matches, repeat step 1 without \`baseAssetId\`. Some older links have no stored base asset ID and are excluded by that filter. Because this search is not limited to one blockchain, the same contract address can match links on different blockchains. Before using an \`id\`, confirm that the link is on the original blockchain:\n   - If the link has a \`baseAssetId\`, use the link only if its \`baseAssetId\` equals the original\n     base asset ID. If it differs, the link is on another blockchain: discard it.\n   - If the link has no \`baseAssetId\`, verify the blockchain from its type:\n      - \`TOKEN_UTILITY\`: call\n        [Return deployed contract data](https://developers.fireblocks.com/api-reference/deployed-contracts/return-deployed-contract-data)\n        (\`GET /v1/tokenization/contracts/{assetId}/{contractAddress}\`) with the original base\n        asset ID and contract address. The link is on the original blockchain only if its\n        \`refId\` equals the returned \`id\`. This match is exact, because a deployed contract ID\n        belongs to one blockchain.\n      - \`FUNGIBLE_TOKEN\`: the link is on the original blockchain only if\n        \`tokenMetadata.blockchain\` equals the original base asset ID.\n      - \`NON_FUNGIBLE_TOKEN\`: the link is on the original blockchain only if\n        \`tokenMetadata.blockchainDescriptor\` identifies the original blockchain.\n\n   Then:\n      - If exactly one link is confirmed on the original blockchain, use its \`id\`.\n      - If this search returns no link with the contract address, or every link it returns is\n        confirmed to be on a different blockchain, go to step 3.\n      - Otherwise the match is ambiguous: some links could not be confirmed, or more than one\n        was. Do not pick one, because the wrong \`id\` returns data for a different token.\n        Contact Fireblocks support with the base asset ID and contract address.\n\n3. If there is still no match, no completed link exists for the contract. Link it with [Link a contract](https://developers.fireblocks.com/api-reference/tokenization/link-a-contract) (\`POST /v1/tokenization/tokens/link\`) using \`type\`, \`baseAssetId\` and \`contractAddress\`; the \`id\` in the response is the token link ID. If that call returns \`409\`, a completed link already exists but was not found by the steps above, typically because its blockchain could not be confirmed. The error body does not include its ID; contact Fireblocks support with the base asset ID and contract address.\n\nThis endpoint returns only \`COMPLETED\` links by default. A token issued through Fireblocks has a \`PENDING\` link until its deployment completes, and a \`PENDING\` link has no token metadata or contract address yet, so the searches above cannot match it even with \`status=PENDING\`. Wait for the deployment to complete and the link to become \`COMPLETED\`, then repeat the lookup.\n\nFor an access registry, use the access registry address as the contract address. Its token link ID is the \`{id}\` for the \`/tokenization/access_registries/{id}\` endpoints.\n\nOperation ID: getLinkedTokens\nDocs: https://docs.fireblocks.com/api/swagger-ui/#/Tokenization/getLinkedTokens'

  static enableJsonFlag = false

  static flags = {
    'page-cursor': Flags.string({
      description: 'Page cursor to get the next page',
    }),
    'page-size': Flags.string({
      description: 'Number of items per page, requesting more then max will return max items',
    }),
    'status': Flags.string({
      description: 'A comma separated list of statuses to filter. Default is "COMPLETED"',
    }),
    'base-asset-id': Flags.string({
      description: 'Filter by blockchain base asset ID. Repeat the key to match any of several base assets, for example \`baseAssetId=ETH&baseAssetId=MATIC\`. Links created before the base asset ID was stored may be excluded by this filter.',
    }),
    'search': Flags.string({
      description: 'Case-insensitive substring search over display name, contract address, and, for fungible and non-fungible tokens, name and symbol. Because matching ignores case, results can include contract addresses that differ only by case, which are distinct addresses on blockchains with case-sensitive addresses, such as Solana. Repeat the key to require all terms to match. Contract address matching is applied to each page after it is fetched, so a page can contain fewer than \`pageSize\` results while \`next\` is still set.',
    }),
    'include-headers': Flags.boolean({
      description: 'Include spec-defined response headers in output',
      default: false,
    }),
  }

  static method = 'GET'
  static path = '/v1/tokenization/tokens'
  static operationId = 'getLinkedTokens'
  static isEa = false
  static responseHeaders: string[] = ["X-Request-ID"]

  async run(): Promise<unknown> {
    const {flags} = await this.parse(GetLinkedTokens)


    const headers: Record<string, string> = {}


    const queryParams: Record<string, string> = {}
    if (flags['page-cursor'] !== undefined && flags['page-cursor'] !== null) {
      queryParams['pageCursor'] = String(flags['page-cursor'])
    }
    if (flags['page-size'] !== undefined && flags['page-size'] !== null) {
      queryParams['pageSize'] = String(flags['page-size'])
    }
    if (flags['status'] !== undefined && flags['status'] !== null) {
      queryParams['status'] = String(flags['status'])
    }
    if (flags['base-asset-id'] !== undefined && flags['base-asset-id'] !== null) {
      queryParams['baseAssetId'] = String(flags['base-asset-id'])
    }
    if (flags['search'] !== undefined && flags['search'] !== null) {
      queryParams['search'] = String(flags['search'])
    }

    const result = await this.makeRequest(
      'GET',
      '/v1/tokenization/tokens',
      {
        headers,
        queryParams,
      },
    )

    return result
  }
}
