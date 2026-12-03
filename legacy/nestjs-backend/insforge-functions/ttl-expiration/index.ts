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

    // Find expired orders (RESERVED with expires_at < now)
    const { data: expiredOrders, error } = await supabase
      .from('orders')
      .select('id, business_id, items:order_items(item_id, quantity)')
      .eq('status', 'RESERVED')
      .lt('expires_at', new Date().toISOString());

    if (error) throw error;

    let processed = 0;
    for (const order of expiredOrders || []) {
      // Update order status to EXPIRED
      await supabase.from('orders').update({ status: 'EXPIRED', cancelled_at: new Date().toISOString() }).eq('id', order.id);

      // Create order event
      await supabase.from('order_events').insert({
        order_id: order.id,
        business_id: order.business_id,
        from_status: 'RESERVED',
        to_status: 'EXPIRED',
        actor_id: 'system',
        actor_role: 'SYSTEM',
        note: 'Reservation expired (TTL reached)',
        device_timestamp: new Date().toISOString(),
      });

      // Release stock
      for (const item of order.items || []) {
        // Get current reserved quantity
        const { data: currentItem } = await supabase
          .from('items')
          .select('reserved_quantity')
          .eq('id', item.item_id)
          .single();

        if (currentItem) {
          await supabase.from('items').update({
            reserved_quantity: Math.max(0, currentItem.reserved_quantity - item.quantity),
          }).eq('id', item.item_id);

          // Create stock event
          await supabase.from('stock_events').insert({
            item_id: item.item_id,
            business_id: order.business_id,
            change: item.quantity,
            reason: 'ttl_expired',
            reference_id: order.id,
            previous_qty: currentItem.reserved_quantity,
            new_qty: Math.max(0, currentItem.reserved_quantity - item.quantity),
          });
        }
      }

      // Create security event
      await supabase.from('security_events').insert({
        business_id: order.business_id,
        event_type: 'order_expired',
        severity: 'info',
        description: `Order ${order.id} expired (TTL reached)`,
        metadata: { orderId: order.id },
      });

      processed++;
    }

    return new Response(
      JSON.stringify({ processed, total: expiredOrders?.length || 0 }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});