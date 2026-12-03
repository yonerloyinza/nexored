-- CreateEnum
CREATE TYPE "AppointmentStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'NO_SHOW', 'AUTO_EXPIRED');

-- CreateEnum
CREATE TYPE "AppointmentType" AS ENUM ('SERVICE', 'TRIP', 'RESERVATION', 'CONSULTATION');

-- CreateTable
CREATE TABLE "agent_landings" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "slug" VARCHAR(64) NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "bio" TEXT,
    "avatar_url" VARCHAR(512),
    "cover_url" VARCHAR(512),
    "phone" VARCHAR(32),
    "whatsapp" VARCHAR(32),
    "email" VARCHAR(255),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "agent_landings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "agent_promoted_items" (
    "id" UUID NOT NULL,
    "landing_id" UUID NOT NULL,
    "item_id" UUID NOT NULL,
    "business_id" UUID NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "custom_title" VARCHAR(128),
    "custom_copy" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agent_promoted_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "appointments" (
    "id" UUID NOT NULL,
    "landing_id" UUID NOT NULL,
    "agent_id" UUID NOT NULL,
    "item_id" UUID,
    "business_id" UUID,
    "order_id" UUID,
    "customer_name" VARCHAR(128) NOT NULL,
    "customer_phone" VARCHAR(32) NOT NULL,
    "customer_email" VARCHAR(255),
    "customer_notes" TEXT,
    "type" "AppointmentType" NOT NULL DEFAULT 'SERVICE',
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "scheduled_at" TIMESTAMPTZ NOT NULL,
    "duration_minutes" INTEGER NOT NULL DEFAULT 60,
    "location" TEXT,
    "meeting_link" VARCHAR(512),
    "status" "AppointmentStatus" NOT NULL DEFAULT 'PENDING',
    "confirmed_at" TIMESTAMPTZ,
    "cancelled_at" TIMESTAMPTZ,
    "cancel_reason" TEXT,
    "completed_at" TIMESTAMPTZ,
    "details" JSONB,
    "chat_thread_id" UUID,
    "chat_expires_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "appointments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "agent_landings_slug_key" ON "agent_landings"("slug");

-- CreateIndex
CREATE INDEX "agent_landings_slug_idx" ON "agent_landings"("slug");

-- CreateIndex
CREATE INDEX "agent_landings_user_id_idx" ON "agent_landings"("user_id");

-- CreateIndex
CREATE INDEX "agent_promoted_items_landing_id_idx" ON "agent_promoted_items"("landing_id");

-- CreateIndex
CREATE INDEX "agent_promoted_items_item_id_idx" ON "agent_promoted_items"("item_id");

-- CreateIndex
CREATE UNIQUE INDEX "agent_promoted_items_landing_id_item_id_key" ON "agent_promoted_items"("landing_id", "item_id");

-- CreateIndex
CREATE UNIQUE INDEX "appointments_order_id_key" ON "appointments"("order_id");

-- CreateIndex
CREATE UNIQUE INDEX "appointments_chat_thread_id_key" ON "appointments"("chat_thread_id");

-- CreateIndex
CREATE INDEX "appointments_landing_id_idx" ON "appointments"("landing_id");

-- CreateIndex
CREATE INDEX "appointments_agent_id_idx" ON "appointments"("agent_id");

-- CreateIndex
CREATE INDEX "appointments_status_idx" ON "appointments"("status");

-- CreateIndex
CREATE INDEX "appointments_scheduled_at_idx" ON "appointments"("scheduled_at");

-- CreateIndex
CREATE INDEX "appointments_customer_phone_idx" ON "appointments"("customer_phone");

-- AddForeignKey
ALTER TABLE "agent_landings" ADD CONSTRAINT "agent_landings_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_promoted_items" ADD CONSTRAINT "agent_promoted_items_landing_id_fkey" FOREIGN KEY ("landing_id") REFERENCES "agent_landings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_promoted_items" ADD CONSTRAINT "agent_promoted_items_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agent_promoted_items" ADD CONSTRAINT "agent_promoted_items_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_landing_id_fkey" FOREIGN KEY ("landing_id") REFERENCES "agent_landings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_item_id_fkey" FOREIGN KEY ("item_id") REFERENCES "items"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_business_id_fkey" FOREIGN KEY ("business_id") REFERENCES "businesses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_chat_thread_id_fkey" FOREIGN KEY ("chat_thread_id") REFERENCES "chat_threads"("id") ON DELETE SET NULL ON UPDATE CASCADE;
