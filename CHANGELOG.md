# Changelog

## v0.11.0 (2026-12-26)

**Classification:** `breaking` — endpoints +2 / -11 / ~1 incompatible / 0 extended.

### Removed endpoints

- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/emails-funnel (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/emails-histograms (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/emails-kpi (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/emails-read-heatmap (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/emails-timeline (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/messages-funnel (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/messages-histograms (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/messages-kpi (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/messages-list (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/messages-read-heatmap (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/campaigns/messages-timeline (reports)`

### Incompatible signature changes

- `GET /v1/workspaces/{workspace_id}/hablla-agent/{hablla_agent_id}/skill/{skill_id} (habllaAgent)`
  - before: `getAgentSkillById(habllaAgentId: string, skillId: string, opts: { query?: { filters?: string } & Record<string, unknown> } = {}): Promise<HabllaAgent>`
  - after: `getAgentSkillById(habllaAgentId: string, skillId: string, opts: { query?: Record<string, unknown> } = {}): Promise<HabllaAgent>`

### Added endpoints

- `GET /v1/workspaces/{workspace_id}/hablla-agent/{hablla_agent_id}/restore/{restore_id} (habllaAgent)`
- `GET /v1/workspaces/{workspace_id}/hablla-agent/{hablla_agent_id}/skill/{skill_id}/history/{history_id} (habllaAgent)`

### Files

- changed `gen_habllaAgent.ts`
- changed `gen_reports.ts`

## v0.10.0 (2026-12-08)

**Classification:** `breaking` — endpoints +7 / -2 / ~0 incompatible / 12 extended.

### Removed endpoints

- `GET /v1/workspaces/{workspace_id}/connections/{id}/max-pricing/visibility (connections)`
- `PUT /v1/workspaces/{workspace_id}/connections/{id}/max-pricing/visibility (connections)`

### Added endpoints

- `DELETE /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/max-pricing (connections)`
- `GET /v1/workspaces/{workspace_id}/connections/{connection_id}/max-prices-bids-history (connections)`
- `GET /v1/workspaces/{workspace_id}/connections/{connection_id}/max-prices-logs (connections)`
- `GET /v1/workspaces/{workspace_id}/connections/{connection_id}/max-pricing/visibility (connections)`
- `PUT /v1/workspaces/{workspace_id}/connections/{connection_id}/max-pricing/visibility (connections)`
- `PUT /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/max-pricing (connections)`
- `PUT /v1/workspaces/{workspace_id}/connections/{id}/access-token (connections)`

### Extended signatures (new optional query keys)

- `GET /v1/workspaces/{workspace_id}/boards (boards)`
  - before: `listBoards(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
  - after: `listBoards(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
- `GET /v1/workspaces/{workspace_id}/boards/{id}/cards (boards)`
  - before: `getCardsV1(id: string, opts: { query?: { limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; no_owner?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
  - after: `getCardsV1(id: string, opts: { query?: { limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; no_owner?: boolean; no_tags?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
- `GET /v1/workspaces/{workspace_id}/cards (cards)`
  - before: `listCardsV1(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
  - after: `listCardsV1(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; no_tags?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
- `GET /v1/workspaces/{workspace_id}/connections (connections)`
  - before: `listConnectionsV1(opts: { query?: { start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
  - after: `listConnectionsV1(opts: { query?: { created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
- `GET /v1/workspaces/{workspace_id}/custom-fields (customFields)`
  - before: `listCustomFields(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; type?: string; target?: string; board?: string; is_required?: boolean; is_sensitive?: boolean; is_visible?: boolean; start_date?: string; end_date?: string; field_date?: string } & Record<string, unknown> } = {}): Promise<Paged<CustomField>>`
  - after: `listCustomFields(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; type?: string; target?: string; board?: string; is_required?: boolean; is_sensitive?: boolean; is_visible?: boolean } & Record<string, unknown> } = {}): Promise<Paged<CustomField>>`
- `GET /v1/workspaces/{workspace_id}/reasons (reasons)`
  - before: `listReasons(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; type?: ReasonTypeCode; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Reason>>`
  - after: `listReasons(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; type?: ReasonTypeCode; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Reason>>`
- `GET /v1/workspaces/{workspace_id}/tags (tags)`
  - before: `listTags(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Tag>>`
  - after: `listTags(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Tag>>`
- `GET /v1/workspaces/{workspace_id}/users (users)`
  - before: `listUsers(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; email?: string; role_type?: SectorRoleTypeCode; no_sector?: string; no_person?: string; no_service?: string; permission?: string; search?: string; populate?: string[]; start_date?: string; end_date?: string; field_date?: string } & Record<string, unknown> } = {}): Promise<unknown>`
  - after: `listUsers(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; email?: string; role_type?: SectorRoleTypeCode; no_sector?: string; no_person?: string; no_service?: string; permission?: string; search?: string; populate?: string[]; start_date?: string; end_date?: string; field_date?: string } & Record<string, unknown> } = {}): Promise<unknown>`
- `GET /v2/workspaces/{workspace_id}/boards/{board_id}/cards (boards)`
  - before: `getCards(boardId: string, opts: { query?: { filters?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; no_owner?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
  - after: `getCards(boardId: string, opts: { query?: { filters?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; no_owner?: boolean; no_tags?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
- `GET /v2/workspaces/{workspace_id}/cards (cards)`
  - before: `listCardsV2(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
  - after: `listCardsV2(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; no_tags?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
- `GET /v2/workspaces/{workspace_id}/connections (connections)`
  - before: `listConnections(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
  - after: `listConnections(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
- `GET /v3/workspaces/{workspace_id}/cards (cards)`
  - before: `listCards(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
  - after: `listCards(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; no_tags?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`

### Files

- changed `gen_boards.ts`
- changed `gen_cards.ts`
- changed `gen_connections.ts`
- changed `gen_customFields.ts`
- changed `gen_reasons.ts`
- changed `gen_tags.ts`
- changed `gen_users.ts`

## v0.9.0 (2026-11-26)

**Classification:** `breaking` — endpoints +33 / -9 / ~0 incompatible / 10 extended.

### Removed endpoints

- `GET /v1/workspaces/{workspace_id}/copilot/reset/{reset_id} (copilot)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/plans/charges (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/plans/charges-partners (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/plans/charges-v2 (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/plans/charges-v3 (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/plans/prices (reports)`
- `PUT /v1/workspaces/{workspace_id}/persons/{person_id}/add-followers (persons)`
- `PUT /v1/workspaces/{workspace_id}/persons/{person_id}/add-sectors (persons)`
- `PUT /v1/workspaces/{workspace_id}/persons/{person_id}/add-users (persons)`

### Added endpoints

- `DELETE /v1/workspaces/{workspace_id}/connections/{connection_id}/whatsapp-sip (connections)`
- `GET /v1/forms/{form_id} (forms)`
- `GET /v1/workspaces/{workspace_id}/connections/{id}/max-pricing/estimate (connections)`
- `GET /v1/workspaces/{workspace_id}/connections/{id}/max-pricing/visibility (connections)`
- `GET /v1/workspaces/{workspace_id}/meta/bm-verification-status (meta)`
- `GET /v1/workspaces/{workspace_id}/queues/{id}/peek (queues)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/calls/details (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/charges (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/charges-partners (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/charges-partners/details (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/charges/details (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/meta/resume (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/billing/prices (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/cards/lists-total-value (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/contracts/usage (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/services/services-per-organization/{services_per_organization_id} (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/services/services-per-person/{services_per_person_id} (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/sessions/meta-resume (reports)`
- `GET /v1/workspaces/{workspace_id}/verify-account-exists (verifyAccountExists)`
- `PATCH /v1/workspaces/{workspace_id}/quotation-settings (quotationSettings)`
- `PATCH /v1/workspaces/{workspace_id}/quotation/{quotation_id} (quotation)`
- `POST /v1/workspaces/{workspace_id}/connections/meta-instagram-login (connections)`
- `POST /v1/workspaces/{workspace_id}/connections/{connection_id}/instagram-private-reply-bot (messages)`
- `POST /v1/workspaces/{workspace_id}/connections/{connection_id}/whatsapp-sip (connections)`
- `POST /v1/workspaces/{workspace_id}/meta/comments (meta)`
- `POST /v1/workspaces/{workspace_id}/meta/comments-bot (meta)`
- `POST /v1/workspaces/{workspace_id}/meta/comments/replies (meta)`
- `POST /v1/workspaces/{workspace_id}/meta/comments/replies-bot (meta)`
- `POST /v1/workspaces/{workspace_id}/meta/instagram-login-auth (meta)`
- `PUT /v1/workspaces/{workspace_id}/connections/{id}/max-pricing/visibility (connections)`
- `PUT /v1/workspaces/{workspace_id}/persons/{id}/add-followers (persons)`
- `PUT /v1/workspaces/{workspace_id}/persons/{id}/add-sectors (persons)`
- `PUT /v1/workspaces/{workspace_id}/persons/{id}/add-users (persons)`

### Extended signatures (new optional query keys)

- `GET /v1/workspaces/{workspace_id}/boards/{id}/cards (boards)`
  - before: `getCardsV1(id: string, opts: { query?: { limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
  - after: `getCardsV1(id: string, opts: { query?: { limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; no_owner?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
- `GET /v1/workspaces/{workspace_id}/cards (cards)`
  - before: `listCardsV1(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
  - after: `listCardsV1(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
- `GET /v1/workspaces/{workspace_id}/connections (connections)`
  - before: `listConnectionsV1(opts: { query?: { start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
  - after: `listConnectionsV1(opts: { query?: { start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
- `GET /v1/workspaces/{workspace_id}/persons/{person_id}/duplicates (persons)`
  - before: `getDuplicates(personId: string, opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string } & Record<string, unknown> } = {}): Promise<Paged<Person>>`
  - after: `getDuplicates(personId: string, opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string } & Record<string, unknown> } = {}): Promise<Paged<Person>>`
- `GET /v2/workspaces/{workspace_id}/boards/{board_id}/cards (boards)`
  - before: `getCards(boardId: string, opts: { query?: { filters?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
  - after: `getCards(boardId: string, opts: { query?: { filters?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; person?: string; organization?: string; user?: string; sector?: string; status?: CardStatusCode; product?: string; reason?: string; rating?: number; tags?: string[]; populate?: string[]; board_populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; has_next_task?: boolean; no_owner?: boolean; next_task_start_date?: unknown; prediction_date?: unknown; entry_date?: unknown; finished_at?: unknown; next_task_type?: TaskTypeCode; custom_fields?: string; list?: string; highlight_old_cards?: boolean; custom_id?: string } & Record<string, unknown> } = {}): Promise<Paged<Board>>`
- `GET /v2/workspaces/{workspace_id}/cards (cards)`
  - before: `listCardsV2(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
  - after: `listCardsV2(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
- `GET /v2/workspaces/{workspace_id}/connections (connections)`
  - before: `listConnections(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
  - after: `listConnections(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
- `GET /v3/workspaces/{workspace_id}/cards (cards)`
  - before: `listCards(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
  - after: `listCards(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; search?: string; campaign?: string; source?: string; list?: string; custom_id?: string; board?: string; person?: string; organization?: string; user?: string; product?: string; service?: string; sector?: string; status?: CardStatusCode; rating?: string; tags?: string[]; followers?: string[]; users?: string[]; populate?: string[]; start_date?: string; end_date?: string; field_date?: string; created_at?: string; updated_at?: unknown; finished_at?: unknown; prediction_date?: unknown; entry_date?: unknown; next_task_start_date?: unknown; next_task_type?: TaskTypeCode; has_next_task?: string; no_owner?: boolean; custom_fields?: string[]; highlight_old_cards?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Card>>`
- `POST /v1/workspaces/{workspace_id}/connections/meta-fanpage-and-instagram (connections)`
  - before: `metaFanpageAndInstagram(body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection>`
  - after: `metaFanpageAndInstagram(body: Partial<Connection>, opts: { query?: { token?: string; sector?: string; pages?: string } & Record<string, unknown> } = {}): Promise<Connection>`
- `POST /v1/workspaces/{workspace_id}/meta/instagram-auth (meta)`
  - before: `instagramAuth(body: Record<string, unknown>, opts: { query?: Record<string, unknown> } = {}): Promise<unknown>`
  - after: `instagramAuth(body: Record<string, unknown>, opts: { query?: { code?: string; access_token?: string } & Record<string, unknown> } = {}): Promise<unknown>`

### Files

- added `gen_forms.ts`
- added `gen_quotationSettings.ts`
- added `gen_verifyAccountExists.ts`
- changed `gen_boards.ts`
- changed `gen_cards.ts`
- changed `gen_connections.ts`
- changed `gen_copilot.ts`
- changed `gen_enums.ts`
- changed `gen_messages.ts`
- changed `gen_meta.ts`
- changed `gen_persons.ts`
- changed `gen_queues.ts`
- changed `gen_quotation.ts`
- changed `gen_reports.ts`

## v0.8.0 (2026-11-03)

**Classification:** `breaking` — o pedido do disparo por workspace ganha dois campos obrigatórios (`missingPersonPolicy`, `duplicatePersonPolicy`); jobs planejados antes seguem com o comportamento com que foram planejados.

### Adicionado

- `missingPersonPolicy`: `create` (cria a pessoa, como antes) ou `skip` — o telefone sem cadastro fica de fora com o desfecho novo `noPerson`, também no caminho direto.
- `duplicatePersonPolicy`: `skip` (fica de fora como `duplicatePersons`, como antes) ou `preferSector` — o disparo segue com UMA das pessoas que têm o telefone: a do setor do disparo e, entre várias (ou nenhuma) no setor, a atualizada mais recentemente; bloqueada ou sem WhatsApp declarado só quando não houver outra.
- `UnresolvedAdvisorPolicy` `{ kind: 'noOwner' }`: o contato segue sem dono alvo — a pessoa criada nasce sem dono e a existente fica com os donos que tem.
- `PersonSnapshot.sectorIds` e `updatedAt`, lidos de `sectors` e `updated_at` da busca v2.

## Não publicado

**Classification:** `additive` — dois campos opcionais no disparo por fluxo; quem não os declara continua enviando a mesma requisição de antes.

### Adicionado

- `FlowDispatchConfig.pacing`: o ritmo da rodada (lote e intervalo em segundos) viaja como `dispatch_config` na campanha `type: flow`, convertido para os minutos da Hablla pelo mesmo `toDispatchConfig` do caminho nativo. Sem ele, o comportamento é o de hoje — lote único, uma execução por linha de uma vez, que é onde a rota de envio devolve `errorCode 103` passado o teto por rajada.
- `FlowDispatchContact.ownerId`: o dono já resolvido pelo chamador vira o `owner_id` daquela linha e a distribuição não decide por ela. Quem resolve o dono por regra própria, por linha, deixa de precisar codificar essa resolução como um conjunto de distribuição e de depender do índice da linha sobreviver à supressão. A distribuição continua valendo para as linhas sem dono próprio.

## v0.5.0 (2026-09-17)

**Classification:** `breaking` — a requisição do disparo por workspace ganha as variáveis do template e as duas políticas novas, e perde o campo de primeiro nome; `DispatchProgress` passa a carregar o orçamento de chamadas.

### Adicionado

- Variáveis do corpo por origem declarada: cada variável do template vem de um campo de pessoa (a coluna da audiência mapeada para ele) ou de um valor digitado, na ordem do template, com reformatação opcional por variável (`firstName`, `capitalize`, `upperCase`) desligada por padrão. Um template pode ter nenhuma, uma ou várias.
- `humanOwnerPolicy`: pessoa já pertencente a outro assessor humano é mantida por padrão e trocada sob demanda, compondo com a política de dono de sistema.
- `existingPersonFieldPolicy`: em pessoa existente, atualiza só os campos que a linha enviou (padrão) ou nada.
- `jobIds(phases)` e `listJobs(phases)`: listagem dos jobs armazenados por conjunto de fases, do mais novo para o mais velho.
- `DispatchProgress.callBudget`: estimativa, gasto e restante das chamadas do job, mais a cota que a estimativa conferiu.
- `start(jobId, { exclusion })`: exclusão relida na confirmação, aplicada antes de qualquer escrita.
- `Hablla.formatVariableValue` e `utils.capitalizeWords`, para a prévia do app reformatar com a mesma função do disparo.
- `ArchivedJobError`: leitura de contatos de um job arquivado falha como erro de domínio nomeado, em vez de `Error` cru.

### Alterado

- O valor de uma variável vai literalmente como veio da coluna ou do campo digitado; o domínio não calcula mais primeiro nome nem capitaliza por conta própria.
- `decideOwnerChange` recebe as settings de dono em vez de dois argumentos soltos, e `OwnerChange` ganha a variante `replaceHumanOwners`.
- A campanha monta `variables.body` com uma entrada por variável e `'<i>_is_expression': false` por índice.
- `DispatchJob` passa a exigir `callEstimate` e `callsSpent`: **job gravado pela v0.4.0 não é legível pela v0.5.0** — a aba `dispatch_jobs` precisa ser esvaziada, e um header sem esses campos lança `IncompatibleJobStoreError` nomeando o job em vez de `TypeError`.
- `existingPersonFieldPolicy: 'none'` com variável de campo de pessoa é **recusada** na validação: a campanha leria o campo que essa política nunca grava e a mensagem sairia com a variável vazia.
- Célula em branco da coluna mapeada conta como não preenchida, junto com a coluna ausente.
- A impressão digital da audiência inclui as variáveis do corpo, para dois disparos que só diferem no valor digitado não serem a mesma coisa para o guard de duplicata.
- `start(jobId, { exclusion })` recusa valor que não seja telefone brasileiro, em vez de ignorá-lo e confirmar o disparo.
- `listJobs`/`jobIds` não devolvem mais job arquivado (não sobrou contato para paginar).
- `DispatchCallBudget.spent` é documentado como piso: a chamada é cobrada antes de o resultado ser lido, mas o que uma confirmação que falhou ou uma rodada perdida gastou não chega ao extrato.

### Removido

- `WorkspaceDispatchRequest.firstNameFieldId` e `DispatchContact.firstName`, com a regra que proibia a linha de trazer o campo de primeiro nome.

## v0.4.0 (2026-09-17)

**Classification:** `breaking` — nova superfície de disparo por token de workspace; `deployToRpo` passa a exigir a verificação de compatibilidade; o disparo em massa por import fica obsoleto.

### Adicionado

- `habllaDomain.workspaceDispatch`: disparo sem fluxo com plan/start/continue/abandon/status, escritas por contato em token de workspace e bearer O(1) por disparo (segmentação, contagem da audiência, campanha v2).
- Exclusão por filtro resolvida antes de qualquer escrita, com teto de páginas, conferência contra o universo contado e retomada entre execuções.
- Runtime GAS: executor de chamadas concorrentes sobre `UrlFetchApp.fetchAll`, store de jobs na planilha e janela de execução.
- Verificação de compatibilidade do RPO (estrita e por regressão) e fachada `hablla.dispatch` no `W_HabllaDomain`.

### Alterado

- `deployToRpo` valida tudo antes da primeira escrita e exige `compatibility`.
- `distributeOwners` respeita pesos por dono.

### Obsoleto

- `habllaDomain.massDispatch` (caminho por import), substituído pelo disparo por token de workspace.

## v0.3.0 (2026-09-16)

**Classification:** `breaking` — endpoints +22 / -15 / ~0 incompatible / 5 extended.

### Removed endpoints

- `DELETE /v1/workspaces/{workspace_id}/temp-tokens/{temp_token_id} (tempTokens)`
- `GET /v1/authentication/verify-email (authentication)`
- `GET /v1/hablla-docs (habllaDocs)`
- `GET /v1/legal-entities (legalEntities)`
- `GET /v1/legal-entities/user/{user_id} (legalEntities)`
- `GET /v1/workspaces/{workspace_id}/temp-tokens (tempTokens)`
- `POST /v1/authentication/login (authentication)`
- `POST /v1/authentication/register-with-external (authentication)`
- `POST /v1/authentication/register-with-password (authentication)`
- `POST /v1/enrichment/check-document (enrichment)`
- `POST /v1/hablla-docs (habllaDocs)`
- `POST /v1/legal-entities (legalEntities)`
- `POST /v1/workspaces/{workspace_id}/temp-tokens (tempTokens)`
- `PUT /v1/hablla-docs/{hablla_doc_id} (habllaDocs)`
- `PUT /v1/legal-entities/{legal_entity_id} (legalEntities)`

### Removed exports

- `gen_enrichment.ts#Enrichment`
- `gen_habllaDocs.ts#HabllaDocs`
- `gen_legalEntities.ts#LegalEntities`
- `gen_tempTokens.ts#TempToken`
- `gen_tempTokens.ts#TempTokens`

### Added endpoints

- `GET /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/analytics (connections)`
- `GET /v1/workspaces/{workspace_id}/meta/analytics (meta)`
- `GET /v1/workspaces/{workspace_id}/meta/profile (meta)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/services/services-per-organization (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/services/services-per-person (reports)`
- `GET /v1/workspaces/{workspace_id}/reports/alloy-reports/workspace-users/history (reports)`
- `GET /v2/authentication/verify-email (authentication)`
- `GET /v2/workspaces/{workspace_id}/meta/auth (meta)`
- `PATCH /v1/workspaces/{workspace_id}/organizations/{organization_id}/pin-person (organizations)`
- `PATCH /v1/workspaces/{workspace_id}/organizations/{organization_id}/pin-person/remove (organizations)`
- `POST /v1/authentication/logout (authentication)`
- `POST /v1/workspaces/{workspace_id}/connections/meta-fanpage (connections)`
- `POST /v1/workspaces/{workspace_id}/connections/meta-fanpage-and-instagram (connections)`
- `POST /v1/workspaces/{workspace_id}/connections/whatsapp-messaging (connections)`
- `POST /v1/workspaces/{workspace_id}/meta/fanpage-auth (meta)`
- `POST /v1/workspaces/{workspace_id}/meta/instagram-auth (meta)`
- `POST /v1/workspaces/{workspace_id}/meta/whatsapp-auth (meta)`
- `POST /v2/authentication/login (authentication)`
- `POST /v2/authentication/register-with-external (authentication)`
- `POST /v2/authentication/register-with-password (authentication)`
- `POST /v2/workspaces/{workspace_id}/meta/auth (meta)`
- `PUT /v1/workspaces/{workspace_id}/meta/profile (meta)`

### Extended signatures (new optional query keys)

- `GET /v1/workspaces/{workspace_id}/connections (connections)`
  - before: `listConnectionsV1(opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
  - after: `listConnectionsV1(opts: { query?: { start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
- `GET /v1/workspaces/{workspace_id}/reasons (reasons)`
  - before: `listReasons(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; type?: ReasonTypeCode; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Reason>>`
  - after: `listReasons(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; type?: ReasonTypeCode; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Reason>>`
- `GET /v1/workspaces/{workspace_id}/sessions (sessions)`
  - before: `listSessions(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; key?: string; connection?: string; category?: string; user_initiated?: string; two_way_enable?: boolean; has_error?: boolean; is_valid?: boolean; expire_at?: string; type?: SessionTypeCode; populate?: string; start_date?: string; end_date?: string; field_date?: string } & Record<string, unknown> } = {}): Promise<Paged<Session>>`
  - after: `listSessions(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; key?: string; connection?: string; person?: string; category?: string; user_initiated?: string; two_way_enable?: boolean; has_error?: boolean; is_valid?: boolean; expire_at?: string; type?: SessionTypeCode; populate?: string; start_date?: string; end_date?: string; field_date?: string } & Record<string, unknown> } = {}): Promise<Paged<Session>>`
- `GET /v1/workspaces/{workspace_id}/tags (tags)`
  - before: `listTags(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Tag>>`
  - after: `listTags(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; sector?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Tag>>`
- `GET /v2/workspaces/{workspace_id}/connections (connections)`
  - before: `listConnections(opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`
  - after: `listConnections(opts: { query?: { filters?: string; start_date?: string; end_date?: string; field_date?: string; created_at?: unknown; updated_at?: unknown; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>>`

### Files

- added `gen_meta.ts`
- removed `gen_enrichment.ts`
- removed `gen_habllaDocs.ts`
- removed `gen_legalEntities.ts`
- removed `gen_tempTokens.ts`
- changed `gen_authentication.ts`
- changed `gen_cards.ts`
- changed `gen_connections.ts`
- changed `gen_enums.ts`
- changed `gen_organizations.ts`
- changed `gen_reasons.ts`
- changed `gen_reports.ts`
- changed `gen_services.ts`
- changed `gen_sessions.ts`
- changed `gen_tags.ts`
