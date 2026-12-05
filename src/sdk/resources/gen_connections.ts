import { Resource } from './base';
import type { Paged } from '../core/types';
import type { ConnectionChannelCode, ConnectionStatusCode } from './gen_enums';

/** A connection (channel integration). */
export interface Connection {
    id: string;
    workspace?: string;
    credential?: string;
    sector?: string;
    name?: string;
    std_name?: string;
    type?: string;
    color?: string;
    key?: string;
    status?: string;
    data?: unknown;
    created_at?: string;
    updated_at?: string;
    workspace_id?: string;
    credential_id?: string;
    sector_id?: string;
    [key: string]: unknown;
}

/** `connections` resource (generated from openapi.json). */
export class Connections extends Resource {
    /**
     * getAnalytics.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/analytics
     * @remarks Documented query: filters (extra keys allowed).
     */
    getAnalytics(connectionId: string, templateId: string, opts: { query?: { filters?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/analytics', { path: { connection_id: connectionId, template_id: templateId }, query: opts.query });
    }

    /**
     * deleteMaxPricing.
     * @method DELETE /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/max-pricing
     * @remarks Any query params may be sent (none documented).
     */
    deleteMaxPricing(connectionId: string, templateId: string, opts: { query?: Record<string, unknown> } = {}): Promise<void> {
        return this.http.delete('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/max-pricing', { path: { connection_id: connectionId, template_id: templateId }, query: opts.query });
    }

    /**
     * putMaxPricing.
     * @method PUT /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/max-pricing
     * @remarks Any query params may be sent (none documented).
     */
    putMaxPricing(connectionId: string, templateId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.put('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}/max-pricing', { path: { connection_id: connectionId, template_id: templateId }, body, query: opts.query });
    }

    /**
     * createDuplicate.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/duplicate/{duplicate_id}
     * @remarks Any query params may be sent (none documented).
     */
    createDuplicate(connectionId: string, duplicateId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/duplicate/{duplicate_id}', { path: { connection_id: connectionId, duplicate_id: duplicateId }, body, query: opts.query });
    }

    /**
     * Get the max price reach estimate of a whatsapp connection.
     * @method GET /v1/workspaces/{workspace_id}/connections/{id}/max-pricing/estimate
     * @remarks Documented query: countries, date_interval (extra keys allowed).
     */
    getEstimate(id: string, opts: { query?: { countries?: string[]; date_interval?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{id}/max-pricing/estimate', { path: { id }, query: opts.query });
    }

    /**
     * Get the max price visibility in WhatsApp Manager.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/max-pricing/visibility
     * @remarks Any query params may be sent (none documented).
     */
    getVisibility(connectionId: string, opts: { query?: Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/max-pricing/visibility', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Set the max price visibility in WhatsApp Manager.
     * @method PUT /v1/workspaces/{workspace_id}/connections/{connection_id}/max-pricing/visibility
     * @remarks Any query params may be sent (none documented).
     */
    putVisibility(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.put('/v1/workspaces/{workspace_id}/connections/{connection_id}/max-pricing/visibility', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * deleteTemplates.
     * @method DELETE /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}
     * @remarks Any query params may be sent (none documented).
     */
    deleteTemplates(connectionId: string, templateId: string, opts: { query?: Record<string, unknown> } = {}): Promise<void> {
        return this.http.delete('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}', { path: { connection_id: connectionId, template_id: templateId }, query: opts.query });
    }

    /**
     * getTemplate.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}
     * @remarks Any query params may be sent (none documented).
     */
    getTemplate(connectionId: string, templateId: string, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}', { path: { connection_id: connectionId, template_id: templateId }, query: opts.query });
    }

    /**
     * putTemplates.
     * @method PUT /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}
     * @remarks Any query params may be sent (none documented).
     */
    putTemplates(connectionId: string, templateId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.put('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/{template_id}', { path: { connection_id: connectionId, template_id: templateId }, body, query: opts.query });
    }

    /**
     * getChat.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/templates/chat
     * @remarks Documented query: filters (extra keys allowed).
     */
    getChat(connectionId: string, opts: { query?: { filters?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates/chat', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Update the access token of a whatsapp or instagram connection credential.
     * @method PUT /v1/workspaces/{workspace_id}/connections/{id}/access-token
     * @remarks Any query params may be sent (none documented).
     */
    putAccessToken(id: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.put('/v1/workspaces/{workspace_id}/connections/{id}/access-token', { path: { id }, body, query: opts.query });
    }

    /**
     * getMaxPricesBidsHistory.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/max-prices-bids-history
     * @remarks Documented query: template, populate, filters (extra keys allowed).
     */
    getMaxPricesBidsHistory(connectionId: string, opts: { query?: { template?: string; populate?: string; filters?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/max-prices-bids-history', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * getMaxPricesLogs.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/max-prices-logs
     * @remarks Documented query: template, populate, filters (extra keys allowed).
     */
    getMaxPricesLogs(connectionId: string, opts: { query?: { template?: string; populate?: string; filters?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/max-prices-logs', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Get all messages by connection id and to.
     * @method GET /v1/workspaces/{workspace_id}/connections/{id}/messages
     * @remarks Documented query: page, limit, order, direction_order, user, body, populate, start_date, end_date, to (extra keys allowed).
     */
    getMessages(id: string, opts: { query?: { page?: string; limit?: number; order?: string; direction_order?: string; user?: string; body?: string; populate?: string[]; start_date?: string; end_date?: string; to?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{id}/messages', { path: { id }, query: opts.query });
    }

    /**
     * Create a message connection.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/messages
     * @remarks Any query params may be sent (none documented).
     */
    messages(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/messages', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Create a message templates connections.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/messages-templates
     * @remarks Any query params may be sent (none documented).
     */
    messagesTemplates(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/messages-templates', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Get all meta waba logs for a connection.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/meta-waba-logs
     * @remarks Documented query: filters, page, limit, order, direction_order, type, start_date, end_date, populate (extra keys allowed).
     */
    getMetaWabaLogs(connectionId: string, opts: { query?: { filters?: string; page?: string; limit?: number; order?: string; direction_order?: string; type?: string; start_date?: string; end_date?: string; populate?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/meta-waba-logs', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Register a whatsapp connection on Meta.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/register
     * @remarks Any query params may be sent (none documented).
     */
    register(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/register', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Subscribe apps on Meta for a connection.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/subscribe-app
     * @remarks Any query params may be sent (none documented).
     */
    subscribeApp(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/subscribe-app', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Get Meta subscribed apps for a connection.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/subscribed-apps
     * @remarks Any query params may be sent (none documented).
     */
    getSubscribedApps(connectionId: string, opts: { query?: Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/subscribed-apps', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Sync connection by id.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/sync
     * @remarks Any query params may be sent (none documented).
     */
    sync(connectionId: string, opts: { query?: Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/sync', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * getTemplates.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}/templates
     * @remarks Documented query: filters (extra keys allowed).
     */
    getTemplates(connectionId: string, opts: { query?: { filters?: string } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * templatesV1.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/templates
     * @remarks Any query params may be sent (none documented).
     */
    templatesV1(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/templates', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Disable calling over SIP on a whatsapp connection.
     * @method DELETE /v1/workspaces/{workspace_id}/connections/{connection_id}/whatsapp-sip
     * @remarks Any query params may be sent (none documented).
     */
    deleteWhatsappSip(connectionId: string, opts: { query?: Record<string, unknown> } = {}): Promise<void> {
        return this.http.delete('/v1/workspaces/{workspace_id}/connections/{connection_id}/whatsapp-sip', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Enable calling over SIP on a whatsapp connection.
     * @method POST /v1/workspaces/{workspace_id}/connections/{connection_id}/whatsapp-sip
     * @remarks Any query params may be sent (none documented).
     */
    whatsappSip(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/{connection_id}/whatsapp-sip', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Delete connection by id.
     * @method DELETE /v1/workspaces/{workspace_id}/connections/{connection_id}
     * @remarks Any query params may be sent (none documented).
     */
    deleteConnection(connectionId: string, opts: { query?: Record<string, unknown> } = {}): Promise<void> {
        return this.http.delete('/v1/workspaces/{workspace_id}/connections/{connection_id}', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Get connection by id.
     * @method GET /v1/workspaces/{workspace_id}/connections/{connection_id}
     * @remarks Any query params may be sent (none documented).
     */
    getConnection(connectionId: string, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/{connection_id}', { path: { connection_id: connectionId }, query: opts.query });
    }

    /**
     * Update connection by id.
     * @method PUT /v1/workspaces/{workspace_id}/connections/{connection_id}
     * @remarks Documented query: populate (extra keys allowed).
     */
    updateConnection(connectionId: string, body: Partial<Connection>, opts: { query?: { populate?: boolean } & Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.put('/v1/workspaces/{workspace_id}/connections/{connection_id}', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Get available connections.
     * @method GET /v1/workspaces/{workspace_id}/connections/availables
     * @remarks Any query params may be sent (none documented).
     */
    getAvailables(opts: { query?: Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/availables', { query: opts.query });
    }

    /**
     * Get connections counter.
     * @method GET /v1/workspaces/{workspace_id}/connections/counters
     * @remarks Any query params may be sent (none documented).
     */
    getCounters(opts: { query?: Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/counters', { query: opts.query });
    }

    /**
     * Create facebook connections from the selected pages.
     * @method POST /v1/workspaces/{workspace_id}/connections/meta-fanpage
     * @remarks Any query params may be sent (none documented).
     */
    metaFanpage(body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/meta-fanpage', { body, query: opts.query });
    }

    /**
     * Create facebook and instagram connections from the selected pages.
     * @method POST /v1/workspaces/{workspace_id}/connections/meta-fanpage-and-instagram
     * @remarks Documented query: token, sector, pages (extra keys allowed).
     */
    metaFanpageAndInstagram(body: Partial<Connection>, opts: { query?: { token?: string; sector?: string; pages?: string } & Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/meta-fanpage-and-instagram', { body, query: opts.query });
    }

    /**
     * Create an instagram connection through Instagram Login.
     * @method POST /v1/workspaces/{workspace_id}/connections/meta-instagram-login
     * @remarks Any query params may be sent (none documented).
     */
    metaInstagramLogin(body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/meta-instagram-login', { body, query: opts.query });
    }

    /**
     * Get connections by array of ids.
     * @method GET /v1/workspaces/{workspace_id}/connections/multiple
     * @remarks Documented query: ids (extra keys allowed).
     */
    getMultiple(opts: { query?: { ids?: string[] } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections/multiple', { query: opts.query });
    }

    /**
     * Create whatsapp connections from the selected phone numbers.
     * @method POST /v1/workspaces/{workspace_id}/connections/whatsapp-messaging
     * @remarks Documented query: token, sector, phones (extra keys allowed).
     */
    whatsappMessaging(body: Partial<Connection>, opts: { query?: { token?: string; sector?: string; phones?: string } & Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections/whatsapp-messaging', { body, query: opts.query });
    }

    /**
     * Get all connections.
     * @method GET /v1/workspaces/{workspace_id}/connections
     * @remarks Documented query: created_at, updated_at, start_date, end_date, field_date, page, limit, order, direction_order, name, key, type, generic_type, types, status, calling_mode, populate, ids, is_deleted (extra keys allowed).
     */
    listConnectionsV1(opts: { query?: { created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v1/workspaces/{workspace_id}/connections', { query: opts.query });
    }

    /**
     * Create a connection.
     * @method POST /v1/workspaces/{workspace_id}/connections
     * @remarks Any query params may be sent (none documented).
     */
    createConnection(body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v1/workspaces/{workspace_id}/connections', { body, query: opts.query });
    }

    /**
     * templates.
     * @method POST /v2/workspaces/{workspace_id}/connections/{connection_id}/templates
     * @remarks Any query params may be sent (none documented).
     */
    templates(connectionId: string, body: Partial<Connection>, opts: { query?: Record<string, unknown> } = {}): Promise<Connection> {
        return this.http.post('/v2/workspaces/{workspace_id}/connections/{connection_id}/templates', { path: { connection_id: connectionId }, body, query: opts.query });
    }

    /**
     * Get all connections (V2).
     * @method GET /v2/workspaces/{workspace_id}/connections
     * @remarks Documented query: filters, created_at, updated_at, start_date, end_date, field_date, page, limit, order, direction_order, name, key, type, generic_type, types, status, calling_mode, populate, ids, is_deleted (extra keys allowed).
     */
    listConnections(opts: { query?: { filters?: string; created_at?: unknown; updated_at?: unknown; start_date?: string; end_date?: string; field_date?: string; page?: string; limit?: number; order?: string; direction_order?: string; name?: string; key?: string; type?: ConnectionChannelCode; generic_type?: ConnectionStatusCode; types?: string[]; status?: ConnectionStatusCode; calling_mode?: string; populate?: string[]; ids?: string[]; is_deleted?: boolean } & Record<string, unknown> } = {}): Promise<Paged<Connection>> {
        return this.http.get('/v2/workspaces/{workspace_id}/connections', { query: opts.query });
    }
}
