-- CreateEnum
CREATE TYPE "TripStatus" AS ENUM ('SCHEDULED', 'BOARDING', 'IN_TRANSIT', 'TERMINAL_STOP', 'DELAYED', 'BREAKDOWN', 'TRANSFERRED', 'FINISHED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('RESERVED', 'BOARDED', 'ALIGHTED', 'NO_SHOW', 'CANCELLED', 'TRANSFERRED');

-- CreateEnum
CREATE TYPE "CommissionType" AS ENUM ('FIXED', 'PERCENTAGE');

-- CreateEnum
CREATE TYPE "MessageTransport" AS ENUM ('WEBSOCKET', 'BLE_OFFLINE', 'SMS_FALLBACK');

-- CreateEnum
CREATE TYPE "MessageCategory" AS ENUM ('BROADCAST', 'TERMINAL_ALERT', 'DIRECT_CHAT', 'PASSENGER_ACK');

-- CreateEnum
CREATE TYPE "ReviewTargetType" AS ENUM ('DRIVER', 'VEHICLE', 'AGENT', 'PASSENGER');

-- CreateTable
CREATE TABLE "vehicles" (
    "id" UUID NOT NULL,
    "driver_id" UUID NOT NULL,
    "plate_number" VARCHAR(20) NOT NULL,
    "model_name" VARCHAR(80) NOT NULL,
    "total_capacity" INTEGER NOT NULL DEFAULT 0,
    "has_ac" BOOLEAN NOT NULL DEFAULT true,
    "photo_url" VARCHAR(512),
    "avg_rating" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "total_reviews" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "vehicles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trips" (
    "id" UUID NOT NULL,
    "driver_id" UUID NOT NULL,
    "assistant_id" UUID,
    "vehicle_id" UUID NOT NULL,
    "origin_name" VARCHAR(100) NOT NULL,
    "destination_name" VARCHAR(100) NOT NULL,
    "departure_time" TIMESTAMPTZ NOT NULL,
    "estimated_arrival" TIMESTAMPTZ,
    "total_capacity" INTEGER NOT NULL,
    "base_price" INTEGER NOT NULL,
    "currency" "Currency" NOT NULL DEFAULT 'CUP',
    "status" "TripStatus" NOT NULL DEFAULT 'SCHEDULED',
    "ble_session_key" VARCHAR(64) NOT NULL,
    "transferred_to_trip_id" UUID,
    "current_lat" DOUBLE PRECISION,
    "current_lng" DOUBLE PRECISION,
    "last_gps_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "trips_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_stops" (
    "id" UUID NOT NULL,
    "trip_id" UUID NOT NULL,
    "stop_order" INTEGER NOT NULL,
    "stop_name" VARCHAR(100) NOT NULL,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "segment_price" INTEGER,
    "estimated_arrival" TIMESTAMPTZ,
    "actual_arrival" TIMESTAMPTZ,
    "actual_departure" TIMESTAMPTZ,
    "is_terminal_break" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "trip_stops_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_events" (
    "id" UUID NOT NULL,
    "trip_id" UUID NOT NULL,
    "reported_by" UUID NOT NULL,
    "event_type" VARCHAR(40) NOT NULL,
    "description" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trip_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "agent_network_links" (
    "id" UUID NOT NULL,
    "driver_id" UUID NOT NULL,
    "parent_user_id" UUID NOT NULL,
    "agent_id" UUID NOT NULL,
    "hierarchy_level" INTEGER NOT NULL DEFAULT 1,
    "default_comm_type" "CommissionType" NOT NULL DEFAULT 'FIXED',
    "default_comm_value" INTEGER NOT NULL DEFAULT 0,
    "default_parcel_comm_value" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_network_links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_agent_permissions" (
    "id" UUID NOT NULL,
    "trip_id" UUID NOT NULL,
    "parent_user_id" UUID NOT NULL,
    "agent_id" UUID NOT NULL,
    "hierarchy_level" INTEGER NOT NULL DEFAULT 1,
    "comm_type" "CommissionType" NOT NULL DEFAULT 'FIXED',
    "comm_value" INTEGER NOT NULL DEFAULT 0,
    "parcel_comm_value" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trip_agent_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bookings" (
    "id" UUID NOT NULL,
    "ticket_code" VARCHAR(12) NOT NULL,
    "trip_id" UUID NOT NULL,
    "passenger_user_id" UUID,
    "sold_by_user_id" UUID NOT NULL,
    "passenger_name" VARCHAR(120) NOT NULL,
    "passenger_phone" VARCHAR(25) NOT NULL,
    "has_app_installed" BOOLEAN NOT NULL DEFAULT false,
    "boarding_stop_id" UUID,
    "alighting_stop_id" UUID,
    "exact_dropoff_note" VARCHAR(180),
    "agreed_price" INTEGER NOT NULL,
    "amount_collected" INTEGER NOT NULL DEFAULT 0,
    "collected_by_user_id" UUID,
    "status" "BookingStatus" NOT NULL DEFAULT 'RESERVED',
    "boarded_at" TIMESTAMPTZ,
    "boarded_lat" DOUBLE PRECISION,
    "boarded_lng" DOUBLE PRECISION,
    "alighted_at" TIMESTAMPTZ,
    "client_sync_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "bookings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "parcels" (
    "id" UUID NOT NULL,
    "tracking_code" VARCHAR(12) NOT NULL,
    "trip_id" UUID NOT NULL,
    "sold_by_user_id" UUID NOT NULL,
    "sender_name" VARCHAR(120) NOT NULL,
    "sender_phone" VARCHAR(25) NOT NULL,
    "receiver_name" VARCHAR(120) NOT NULL,
    "receiver_phone" VARCHAR(25) NOT NULL,
    "delivery_stop_id" UUID,
    "delivery_note" VARCHAR(180),
    "description" VARCHAR(200) NOT NULL,
    "photo_url" VARCHAR(512),
    "fee_amount" INTEGER NOT NULL,
    "is_paid" BOOLEAN NOT NULL DEFAULT false,
    "status" VARCHAR(25) NOT NULL DEFAULT 'in_custody',
    "delivered_at" TIMESTAMPTZ,
    "client_sync_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "parcels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "commission_ledger" (
    "id" UUID NOT NULL,
    "trip_id" UUID NOT NULL,
    "booking_id" UUID,
    "parcel_id" UUID,
    "payer_user_id" UUID NOT NULL,
    "beneficiary_user_id" UUID NOT NULL,
    "hierarchy_level" INTEGER NOT NULL,
    "gross_commission" INTEGER NOT NULL,
    "ceded_to_subagents" INTEGER NOT NULL DEFAULT 0,
    "net_retained" INTEGER NOT NULL,
    "settlement_status" VARCHAR(20) NOT NULL DEFAULT 'pending',
    "settled_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "commission_ledger_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_messages" (
    "id" UUID NOT NULL,
    "trip_id" UUID NOT NULL,
    "sender_id" UUID NOT NULL,
    "recipient_id" UUID,
    "booking_id" UUID,
    "category" "MessageCategory" NOT NULL DEFAULT 'DIRECT_CHAT',
    "transport" "MessageTransport" NOT NULL DEFAULT 'WEBSOCKET',
    "content" TEXT NOT NULL,
    "countdown_seconds" INTEGER,
    "client_sync_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trip_messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "terminal_alert_acks" (
    "id" UUID NOT NULL,
    "message_id" UUID NOT NULL,
    "booking_id" UUID NOT NULL,
    "ack_status" VARCHAR(30) NOT NULL,
    "transport" "MessageTransport" NOT NULL DEFAULT 'WEBSOCKET',
    "responded_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "terminal_alert_acks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "trip_reviews" (
    "id" UUID NOT NULL,
    "trip_id" UUID NOT NULL,
    "booking_id" UUID,
    "reviewer_id" UUID NOT NULL,
    "target_type" "ReviewTargetType" NOT NULL,
    "target_id" UUID NOT NULL,
    "rating" INTEGER NOT NULL,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "comment" VARCHAR(300),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trip_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "operator_subscriptions" (
    "id" UUID NOT NULL,
    "driver_id" UUID NOT NULL,
    "plan_name" VARCHAR(50) NOT NULL DEFAULT 'standard',
    "monthly_fee" INTEGER NOT NULL DEFAULT 0,
    "per_passenger_fee" INTEGER NOT NULL DEFAULT 0,
    "prepaid_balance" INTEGER NOT NULL DEFAULT 0,
    "status" VARCHAR(20) NOT NULL DEFAULT 'active',
    "valid_until" TIMESTAMPTZ NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "operator_subscriptions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "vehicles_plate_number_key" ON "vehicles"("plate_number");

-- CreateIndex
CREATE INDEX "vehicles_driver_id_idx" ON "vehicles"("driver_id");

-- CreateIndex
CREATE INDEX "trips_driver_id_idx" ON "trips"("driver_id");

-- CreateIndex
CREATE INDEX "trips_driver_id_status_idx" ON "trips"("driver_id", "status");

-- CreateIndex
CREATE INDEX "trips_departure_time_idx" ON "trips"("departure_time");

-- CreateIndex
CREATE INDEX "trip_stops_trip_id_idx" ON "trip_stops"("trip_id");

-- CreateIndex
CREATE UNIQUE INDEX "trip_stops_trip_id_stop_order_key" ON "trip_stops"("trip_id", "stop_order");

-- CreateIndex
CREATE INDEX "trip_events_trip_id_idx" ON "trip_events"("trip_id");

-- CreateIndex
CREATE INDEX "trip_events_trip_id_created_at_idx" ON "trip_events"("trip_id", "created_at");

-- CreateIndex
CREATE INDEX "agent_network_links_driver_id_idx" ON "agent_network_links"("driver_id");

-- CreateIndex
CREATE INDEX "agent_network_links_agent_id_idx" ON "agent_network_links"("agent_id");

-- CreateIndex
CREATE UNIQUE INDEX "agent_network_links_driver_id_parent_user_id_agent_id_key" ON "agent_network_links"("driver_id", "parent_user_id", "agent_id");

-- CreateIndex
CREATE INDEX "trip_agent_permissions_trip_id_idx" ON "trip_agent_permissions"("trip_id");

-- CreateIndex
CREATE INDEX "trip_agent_permissions_agent_id_idx" ON "trip_agent_permissions"("agent_id");

-- CreateIndex
CREATE UNIQUE INDEX "trip_agent_permissions_trip_id_agent_id_key" ON "trip_agent_permissions"("trip_id", "agent_id");

-- CreateIndex
CREATE UNIQUE INDEX "bookings_ticket_code_key" ON "bookings"("ticket_code");

-- CreateIndex
CREATE UNIQUE INDEX "bookings_client_sync_id_key" ON "bookings"("client_sync_id");

-- CreateIndex
CREATE INDEX "bookings_trip_id_idx" ON "bookings"("trip_id");

-- CreateIndex
CREATE INDEX "bookings_trip_id_status_idx" ON "bookings"("trip_id", "status");

-- CreateIndex
CREATE INDEX "bookings_sold_by_user_id_idx" ON "bookings"("sold_by_user_id");

-- CreateIndex
CREATE INDEX "bookings_passenger_phone_idx" ON "bookings"("passenger_phone");

-- CreateIndex
CREATE INDEX "bookings_ticket_code_idx" ON "bookings"("ticket_code");

-- CreateIndex
CREATE UNIQUE INDEX "parcels_tracking_code_key" ON "parcels"("tracking_code");

-- CreateIndex
CREATE UNIQUE INDEX "parcels_client_sync_id_key" ON "parcels"("client_sync_id");

-- CreateIndex
CREATE INDEX "parcels_trip_id_idx" ON "parcels"("trip_id");

-- CreateIndex
CREATE INDEX "parcels_trip_id_status_idx" ON "parcels"("trip_id", "status");

-- CreateIndex
CREATE INDEX "parcels_sold_by_user_id_idx" ON "parcels"("sold_by_user_id");

-- CreateIndex
CREATE INDEX "parcels_tracking_code_idx" ON "parcels"("tracking_code");

-- CreateIndex
CREATE INDEX "commission_ledger_trip_id_idx" ON "commission_ledger"("trip_id");

-- CreateIndex
CREATE INDEX "commission_ledger_beneficiary_user_id_idx" ON "commission_ledger"("beneficiary_user_id");

-- CreateIndex
CREATE INDEX "commission_ledger_settlement_status_idx" ON "commission_ledger"("settlement_status");

-- CreateIndex
CREATE UNIQUE INDEX "trip_messages_client_sync_id_key" ON "trip_messages"("client_sync_id");

-- CreateIndex
CREATE INDEX "trip_messages_trip_id_idx" ON "trip_messages"("trip_id");

-- CreateIndex
CREATE INDEX "trip_messages_trip_id_created_at_idx" ON "trip_messages"("trip_id", "created_at");

-- CreateIndex
CREATE INDEX "trip_messages_sender_id_idx" ON "trip_messages"("sender_id");

-- CreateIndex
CREATE INDEX "terminal_alert_acks_message_id_idx" ON "terminal_alert_acks"("message_id");

-- CreateIndex
CREATE UNIQUE INDEX "terminal_alert_acks_message_id_booking_id_key" ON "terminal_alert_acks"("message_id", "booking_id");

-- CreateIndex
CREATE INDEX "trip_reviews_trip_id_idx" ON "trip_reviews"("trip_id");

-- CreateIndex
CREATE INDEX "trip_reviews_target_id_idx" ON "trip_reviews"("target_id");

-- CreateIndex
CREATE UNIQUE INDEX "trip_reviews_trip_id_reviewer_id_target_type_target_id_key" ON "trip_reviews"("trip_id", "reviewer_id", "target_type", "target_id");

-- CreateIndex
CREATE INDEX "operator_subscriptions_driver_id_idx" ON "operator_subscriptions"("driver_id");

-- CreateIndex
CREATE INDEX "operator_subscriptions_status_idx" ON "operator_subscriptions"("status");

-- AddForeignKey
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_driver_id_fkey" FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trips" ADD CONSTRAINT "trips_driver_id_fkey" FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trips" ADD CONSTRAINT "trips_assistant_id_fkey" FOREIGN KEY ("assistant_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trips" ADD CONSTRAINT "trips_vehicle_id_fkey" FOREIGN KEY ("vehicle_id") REFERENCES "vehicles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trips" ADD CONSTRAINT "trips_transferred_to_trip_id_fkey" FOREIGN KEY ("transferred_to_trip_id") REFERENCES "trips"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_stops" ADD CONSTRAINT "trip_stops_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_events" ADD CONSTRAINT "trip_events_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_events" ADD CONSTRAINT "trip_events_reported_by_fkey" FOREIGN KEY ("reported_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_network_links" ADD CONSTRAINT "agent_network_links_driver_id_fkey" FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_network_links" ADD CONSTRAINT "agent_network_links_parent_user_id_fkey" FOREIGN KEY ("parent_user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_network_links" ADD CONSTRAINT "agent_network_links_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_agent_permissions" ADD CONSTRAINT "trip_agent_permissions_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_agent_permissions" ADD CONSTRAINT "trip_agent_permissions_parent_user_id_fkey" FOREIGN KEY ("parent_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_agent_permissions" ADD CONSTRAINT "trip_agent_permissions_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_passenger_user_id_fkey" FOREIGN KEY ("passenger_user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_sold_by_user_id_fkey" FOREIGN KEY ("sold_by_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_collected_by_user_id_fkey" FOREIGN KEY ("collected_by_user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_boarding_stop_id_fkey" FOREIGN KEY ("boarding_stop_id") REFERENCES "trip_stops"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_alighting_stop_id_fkey" FOREIGN KEY ("alighting_stop_id") REFERENCES "trip_stops"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "parcels" ADD CONSTRAINT "parcels_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "parcels" ADD CONSTRAINT "parcels_sold_by_user_id_fkey" FOREIGN KEY ("sold_by_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "parcels" ADD CONSTRAINT "parcels_delivery_stop_id_fkey" FOREIGN KEY ("delivery_stop_id") REFERENCES "trip_stops"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commission_ledger" ADD CONSTRAINT "commission_ledger_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commission_ledger" ADD CONSTRAINT "commission_ledger_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commission_ledger" ADD CONSTRAINT "commission_ledger_parcel_id_fkey" FOREIGN KEY ("parcel_id") REFERENCES "parcels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commission_ledger" ADD CONSTRAINT "commission_ledger_payer_user_id_fkey" FOREIGN KEY ("payer_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "commission_ledger" ADD CONSTRAINT "commission_ledger_beneficiary_user_id_fkey" FOREIGN KEY ("beneficiary_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_messages" ADD CONSTRAINT "trip_messages_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_messages" ADD CONSTRAINT "trip_messages_sender_id_fkey" FOREIGN KEY ("sender_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_messages" ADD CONSTRAINT "trip_messages_recipient_id_fkey" FOREIGN KEY ("recipient_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_messages" ADD CONSTRAINT "trip_messages_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "terminal_alert_acks" ADD CONSTRAINT "terminal_alert_acks_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "trip_messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "terminal_alert_acks" ADD CONSTRAINT "terminal_alert_acks_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_reviews" ADD CONSTRAINT "trip_reviews_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_reviews" ADD CONSTRAINT "trip_reviews_booking_id_fkey" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_reviews" ADD CONSTRAINT "trip_reviews_reviewer_id_fkey" FOREIGN KEY ("reviewer_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "operator_subscriptions" ADD CONSTRAINT "operator_subscriptions_driver_id_fkey" FOREIGN KEY ("driver_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
