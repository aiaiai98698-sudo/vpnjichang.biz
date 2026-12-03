# DATA DICTIONARY

## Brand Schema (`src/data/brands.json`)
- `recordId`: string (`"01"` .. `"33"`) — original archive sequence
- `entityId`: string (`"brand-01"` .. `"brand-33"`)
- `slug`: string (unique URL slug)
- `name`: string (Chinese/primary brand name)
- `aliases`: string[]
- `accentColor`: string (hex color unique per brand for charts)
- `displayOrder`: number | null (`1`..`14` for the 14 commercial display brands, `null` for others)
- `editorialRank`: number | null (strictly separated from `displayOrder`; `null` when no independent full-matrix benchmark exists)
- `status`: `"Active"` | `"Historical"` | `"Pending Verification"` | `"Conflicting"`
- `foundedYear`: number | null
- `promoUrl`: string (exact affiliate URL preserved)
- `promoUrlAlt`: string | null (for brands with multiple entry URLs like Firefly / 云界线)
- `promoCode`: string | null
- `promoCodeAlt`: string[]
- `promoDiscountNote`: string | null
- `paymentMethods`: string[]
- `clientMode`: `"Both"` | `"Proprietary Only"` | `"Third-party Only"` | `"Unknown"`
- `supportedClients`: string[]
- `protocols`: string[]
- `routeTypes`: string[] (`"IEPL"`, `"IPLC"`, `"BGP"`, `"内网专线"`, `"三网优化"`, `"直连"`)
- `regions`: { name: string; count: number | null }[]
- `speedData`: { status: DataStatus; testDate: string | null; peakHour: boolean; note: string; regions: { region: string; latencyMs: number | null; downloadMbps: number | null }[] }
- `aiStreaming`: { status: DataStatus; supported: string[]; conditional: string[]; unsupported: string[]; unknown: string[]; note: string }
- `summary`: string
- `pros`: string[]
- `limitations`: string[]
- `risks`: string[]
- `suitableFor`: string[]
- `notSuitableFor`: string[]
- `sources`: string[]
- `verifiedDate`: string
- `updatedDate`: string

## DataStatus Enum
- `"Measured Data"`
- `"User Supplied Record"`
- `"Vendor Data"`
- `"Third-party Data"`
- `"Historical"`
- `"Not Tested"`
- `"Conflicting"`
- `"Pending Verification"`
