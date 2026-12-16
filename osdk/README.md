<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kenchi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kenchi-v1`
- **Display Name**: Kenchi Provenance-Gated Valuation
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kenchiValuationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kenchiValuationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Observation` (PK: `entityId`) — A single data point gathered from an independent authority (e.g., a land registry, OECD HPI, or commercial broker feed). Observations are never trusted in isolation.
- `Parcel` (PK: `entityId`) — A real-estate parcel under valuation — the subject of the fusion pipeline. Each parcel aggregates observations from multiple disagreeing authorities.
- `ProvenanceGovernor` (PK: `entityId`) — The governance authority that gates valuation outputs. It enforces evidence sufficiency, disagreement tolerance, and egress policy before any result is published.
- `SourceRegistry` (PK: `entityId`) — A registry of independent data authorities contributing observations. Tracks source health, freshness, and trust posture.
- `ValuationResult` (PK: `entityId`) — The fused, uncertainty-quantified output of the valuation pipeline. May be a point estimate with confidence bounds or a refusal (wide band / insufficient evidence).
- `RegionReport` (PK: `entityId`) — An aggregated valuation summary for a geographic region, compiled from multiple parcel-level results under governor oversight.
