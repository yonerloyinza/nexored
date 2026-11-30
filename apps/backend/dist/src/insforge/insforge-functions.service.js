"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InsforgeFunctionsService = void 0;
const common_1 = require("@nestjs/common");
const insforge_service_1 = require("./insforge.service");
let InsforgeFunctionsService = class InsforgeFunctionsService {
    constructor(insforge) {
        this.insforge = insforge;
    }
    async createFunction(functionData) {
        return this.insforge.request('POST', '/functions', functionData);
    }
    async getFunction(slug) {
        return this.insforge.request('GET', `/functions/${slug}`);
    }
    async listFunctions() {
        return this.insforge.request('GET', '/functions');
    }
    async updateFunction(slug, updates) {
        return this.insforge.request('PATCH', `/functions/${slug}`, updates);
    }
    async deleteFunction(slug) {
        await this.insforge.request('DELETE', `/functions/${slug}`);
    }
    async deployFunction(slug, sourceCode) {
        return this.insforge.request('POST', `/functions/${slug}/deploy`, { source_code: sourceCode });
    }
    async getDeploymentStatus(slug, version) {
        return this.insforge.request('GET', `/functions/${slug}/deployments/${version}`);
    }
    async listDeployments(slug) {
        return this.insforge.request('GET', `/functions/${slug}/deployments`);
    }
    async rollbackDeployment(slug, version) {
        return this.insforge.request('POST', `/functions/${slug}/rollback`, { version });
    }
    async invokeFunction(options) {
        const { functionSlug, payload, headers, timeout } = options;
        return this.insforge.request('POST', `/functions/${functionSlug}/invoke`, payload, {
            headers: {
                ...headers,
                ...(timeout && { 'X-Timeout': timeout.toString() }),
            },
        });
    }
    async invokeFunctionAsync(functionSlug, payload) {
        return this.insforge.request('POST', `/functions/${functionSlug}/invoke-async`, payload);
    }
    async getInvocationResult(requestId) {
        return this.insforge.request('GET', `/functions/invocations/${requestId}`);
    }
    async getFunctionLogs(slug, options) {
        const params = new URLSearchParams();
        if (options?.limit)
            params.append('limit', options.limit.toString());
        if (options?.offset)
            params.append('offset', options.offset.toString());
        if (options?.level)
            params.append('level', options.level);
        if (options?.since)
            params.append('since', options.since);
        return this.insforge.request('GET', `/functions/${slug}/logs?${params.toString()}`);
    }
    async createCronJob(job) {
        return this.insforge.request('POST', '/functions/cron', job);
    }
    async getCronJob(id) {
        return this.insforge.request('GET', `/functions/cron/${id}`);
    }
    async listCronJobs(functionId) {
        const params = functionId ? `?function_id=${functionId}` : '';
        return this.insforge.request('GET', `/functions/cron${params}`);
    }
    async updateCronJob(id, updates) {
        return this.insforge.request('PATCH', `/functions/cron/${id}`, updates);
    }
    async deleteCronJob(id) {
        await this.insforge.request('DELETE', `/functions/cron/${id}`);
    }
    async createTTLExpirationFunction() {
        return this.createFunction({
            name: 'TTL Expiration Worker',
            slug: 'ttl-expiration-worker',
            description: 'Processes order TTL expiration and releases stock',
            runtime: 'deno',
            entry_point: 'main.ts',
            source_code: `
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Find expired orders
    const { data: expiredOrders, error } = await supabase
      .from('orders')
      .select('id, business_id, items(item_id, quantity)')
      .eq('status', 'RESERVED')
      .lt('expires_at', new Date().toISOString());

    if (error) throw error;

    for (const order of expiredOrders || []) {
      // Update order status
      await supabase.from('orders').update({ status: 'EXPIRED' }).eq('id', order.id);
      
      // Create order event
      await supabase.from('order_events').insert({
        order_id: order.id,
        business_id: order.business_id,
        from_status: 'RESERVED',
        to_status: 'EXPIRED',
        actor_id: 'system',
        actor_role: 'SYSTEM',
        note: 'Reservation expired (TTL reached)',
      });

      // Release stock
      for (const item of order.items) {
        await supabase.rpc('release_stock', {
          p_item_id: item.item_id,
          p_quantity: item.quantity,
          p_reason: 'ttl_expired',
          p_reference_id: order.id,
        });
      }
    }

    return new Response(
      JSON.stringify({ processed: expiredOrders?.length || 0 }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
      `,
            timeout: 30000,
            memory_limit: 128,
        });
    }
    async createSettlementReminderFunction() {
        return this.createFunction({
            name: 'Settlement Reminder Worker',
            slug: 'settlement-reminder-worker',
            description: 'Sends reminders for pending settlements',
            runtime: 'deno',
            entry_point: 'main.ts',
            source_code: `
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { data: pendingSettlements, error } = await supabase
      .from('settlements')
      .select('id, business_id, requester_id, amount, currency')
      .eq('status', 'REQUESTED')
      .lt('requested_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());

    if (error) throw error;

    for (const settlement of pendingSettlements || []) {
      // Create security event for owner notification
      await supabase.from('security_events').insert({
        business_id: settlement.business_id,
        user_id: settlement.requester_id,
        event_type: 'settlement_reminder',
        severity: 'info',
        description: \`Settlement \${settlement.id} pending for 24h\`,
        metadata: { settlementId: settlement.id, amount: settlement.amount, currency: settlement.currency },
      });
    }

    return new Response(
      JSON.stringify({ reminded: pendingSettlements?.length || 0 }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
      `,
            timeout: 30000,
            memory_limit: 128,
        });
    }
    async createReputationCalculationFunction() {
        return this.createFunction({
            name: 'Reputation Calculation Worker',
            slug: 'reputation-calculation-worker',
            description: 'Calculates reputation scores for businesses and agents',
            runtime: 'deno',
            entry_point: 'main.ts',
            source_code: `
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { data: businesses } = await supabase.from('businesses').select('id').eq('is_active', true);

    for (const business of businesses || []) {
      // Agent reputation
      const { data: agents } = await supabase
        .from('business_members')
        .select('user_id')
        .eq('business_id', business.id)
        .eq('role', 'AGENT')
        .eq('status', 'ACTIVE');

      for (const agent of agents || []) {
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
        
        const { data: orders } = await supabase
          .from('orders')
          .select('status, created_at')
          .eq('business_id', business.id)
          .eq('agent_id', agent.user_id)
          .gte('created_at', thirtyDaysAgo);

        const total = orders?.length || 0;
        const completed = orders?.filter(o => o.status === 'COMPLETED').length || 0;
        const expired = orders?.filter(o => o.status === 'EXPIRED').length || 0;
        const closureRate = total > 0 ? (completed / total) * 100 : 0;

        await supabase.from('reputation_scores').upsert({
          business_id: business.id,
          user_id: agent.user_id,
          role: 'AGENT',
          closure_rate: closureRate,
          total_orders: total,
          completed_orders: completed,
          expired_orders: expired,
          calculated_at: new Date().toISOString(),
        }, { onConflict: 'business_id,user_id,role' });
      }

      // Courier reputation
      const { data: couriers } = await supabase
        .from('business_members')
        .select('user_id')
        .eq('business_id', business.id)
        .eq('role', 'COURIER')
        .eq('status', 'ACTIVE');

      for (const courier of couriers || []) {
        const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
        
        const { data: orders } = await supabase
          .from('orders')
          .select('status')
          .eq('business_id', business.id)
          .eq('courier_id', courier.user_id)
          .gte('created_at', thirtyDaysAgo);

        const total = orders?.length || 0;
        const completed = orders?.filter(o => o.status === 'COMPLETED').length || 0;
        const closureRate = total > 0 ? (completed / total) * 100 : 0;

        const { data: disputed } = await supabase
          .from('settlements')
          .select('id', { count: 'exact' })
          .eq('business_id', business.id)
          .eq('requester_id', courier.user_id)
          .eq('status', 'DISPUTED');

        await supabase.from('reputation_scores').upsert({
          business_id: business.id,
          user_id: courier.user_id,
          role: 'COURIER',
          closure_rate: closureRate,
          total_orders: total,
          completed_orders: completed,
          disputed_settlements: disputed?.length || 0,
          calculated_at: new Date().toISOString(),
        }, { onConflict: 'business_id,user_id,role' });
      }

      // Business reputation
      const { data: settlements } = await supabase
        .from('settlements')
        .select('status, confirmed_at, requested_at')
        .eq('business_id', business.id)
        .gte('requested_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const totalSettlements = settlements?.length || 0;
      const confirmedOnTime = settlements?.filter(s => 
        s.status === 'CONFIRMED' && s.confirmed_at && s.requested_at &&
        new Date(s.confirmed_at).getTime() - new Date(s.requested_at).getTime() <= 48 * 60 * 60 * 1000
      ).length || 0;
      const paymentPunctuality = totalSettlements > 0 ? (confirmedOnTime / totalSettlements) * 100 : 100;

      const { data: orders } = await supabase
        .from('orders')
        .select('status')
        .eq('business_id', business.id)
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const totalOrders = orders?.length || 0;
      const completedOrders = orders?.filter(o => o.status === 'COMPLETED').length || 0;
      const expiredOrders = orders?.filter(o => o.status === 'EXPIRED').length || 0;
      const conversionRate = totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0;

      await supabase.from('reputation_scores').upsert({
        business_id: business.id,
        user_id: business.id,
        role: 'OWNER',
        payment_punctuality: paymentPunctuality,
        conversion_rate: conversionRate,
        calculated_at: new Date().toISOString(),
      }, { onConflict: 'business_id,user_id,role' });
    }

    return new Response(
      JSON.stringify({ processed: businesses?.length || 0 }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
      `,
            timeout: 60000,
            memory_limit: 256,
        });
    }
    async createCommissionReleaseFunction() {
        return this.createFunction({
            name: 'Commission Release Worker',
            slug: 'commission-release-worker',
            description: 'Releases agent commissions after guarantee period',
            runtime: 'deno',
            entry_point: 'main.ts',
            source_code: `
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Find completed orders past guarantee period
    const { data: businesses } = await supabase.from('businesses').select('id, guarantee_days').eq('is_active', true);

    for (const business of businesses || []) {
      const guaranteeMs = (business.guarantee_days || 7) * 24 * 60 * 60 * 1000;
      const cutoff = new Date(Date.now() - guaranteeMs).toISOString();

      const { data: completedOrders } = await supabase
        .from('orders')
        .select('id, agent_id, commission_amount, currency, completed_at, business_id')
        .eq('status', 'COMPLETED')
        .not('agent_id', 'is', null)
        .lt('completed_at', cutoff);

      for (const order of completedOrders || []) {
        // Check if commission already released
        const { data: existing } = await supabase
          .from('wallet_transactions')
          .select('id')
          .eq('reference_id', order.id)
          .eq('reason', 'commission_released')
          .maybeSingle();

        if (existing) continue;

        // Get agent's commission wallet
        const { data: wallet } = await supabase
          .from('wallets')
          .select('id, held_balance')
          .eq('business_id', order.business_id)
          .eq('user_id', order.agent_id)
          .eq('type', 'COMMISSION')
          .eq('currency', order.currency)
          .maybeSingle();

        if (!wallet || wallet.held_balance < order.commission_amount) continue;

        // Move from held to available
        await supabase.rpc('release_commission', {
          p_wallet_id: wallet.id,
          p_amount: order.commission_amount,
          p_idempotency_key: \`release_comm_\${order.id}\`,
        });
      }
    }

    return new Response(
      JSON.stringify({ released: true }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
      `,
            timeout: 30000,
            memory_limit: 128,
        });
    }
};
exports.InsforgeFunctionsService = InsforgeFunctionsService;
exports.InsforgeFunctionsService = InsforgeFunctionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [insforge_service_1.InsforgeService])
], InsforgeFunctionsService);
//# sourceMappingURL=insforge-functions.service.js.map