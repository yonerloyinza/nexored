import 'package:drift/drift.dart';
import 'package:drift/native.dart';
import 'package:path_provider/path_provider.dart';
import 'package:path/path.dart' as p;
import 'dart:io';

part 'app_database.g.dart';

// ============================================
// TABLES
// ============================================

class Users extends Table {
  TextColumn get id => text()();
  TextColumn get email => text().nullable()();
  TextColumn get phone => text().nullable()();
  TextColumn get passwordHash => text().named('password_hash').nullable()();
  TextColumn get fullName => text().named('full_name')();
  TextColumn get avatarUrl => text().named('avatar_url').nullable()();
  BoolColumn get isActive => boolean().named('is_active').withDefault(const Constant(true))();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class Businesses extends Table {
  TextColumn get id => text()();
  TextColumn get name => text()();
  TextColumn get slug => text()();
  TextColumn get description => text().nullable()();
  TextColumn get logoUrl => text().named('logo_url').nullable()();
  TextColumn get coverUrl => text().named('cover_url').nullable()();
  TextColumn get address => text().nullable()();
  RealColumn get latitude => real().nullable()();
  RealColumn get longitude => real().nullable()();
  TextColumn get phone => text().nullable()();
  TextColumn get email => text().nullable()();
  TextColumn get website => text().nullable()();
  TextColumn get timezone => text().withDefault(const Constant('America/Havana'))();
  TextColumn get currencyList => text().named('currency_list')(); // JSON array
  IntColumn get defaultTtlMinutes => integer().named('default_ttl_minutes').withDefault(const Constant(120))();
  IntColumn get guaranteeDays => integer().named('guarantee_days').withDefault(const Constant(7))();
  TextColumn get catalogVisibility => text().named('catalog_visibility').withDefault(const Constant('PUBLIC'))();
  BoolColumn get isActive => boolean().named('is_active').withDefault(const Constant(true))();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class BusinessMembers extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get userId => text().named('user_id')();
  TextColumn get role => text()(); // OWNER, CASHIER, AGENT, COURIER
  TextColumn get status => text().withDefault(const Constant('ACTIVE'))(); // ACTIVE, PENDING_APPROVAL, BLOCKED
  TextColumn get invitedBy => text().named('invited_by').nullable()();
  DateTimeColumn get joinedAt => dateTime().named('joined_at').withDefault(currentDateAndTime)();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class Items extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get type => text()(); // PHYSICAL_PRODUCT, TICKET_PASSAGE, RESTAURANT_PROMO
  TextColumn get name => text()();
  TextColumn get description => text().nullable()();
  IntColumn get basePrice => integer().named('base_price')(); // Minor units
  TextColumn get currency => text()();
  IntColumn get stockQuantity => integer().named('stock_quantity').withDefault(const Constant(0))();
  IntColumn get reservedQuantity => integer().named('reserved_quantity').withDefault(const Constant(0))();
  IntColumn get ttlMinutes => integer().named('ttl_minutes').nullable()();
  TextColumn get visibility => text().withDefault(const Constant('PUBLIC'))();
  BoolColumn get requiresApproval => boolean().named('requires_approval').withDefault(const Constant(false))();
  BoolColumn get isActive => boolean().named('is_active').withDefault(const Constant(true))();
  IntColumn get sortOrder => integer().named('sort_order').withDefault(const Constant(0))();
  TextColumn get details => text()(); // JSON
  TextColumn get marketingImages => text().named('marketing_images').withDefault(const Constant('[]'))(); // JSON array
  TextColumn get marketingPdfUrl => text().named('marketing_pdf_url').nullable()();
  TextColumn get marketingCopy => text().named('marketing_copy').nullable()();
  TextColumn get referralCode => text().named('referral_code')();

  @override
  Set<Column> get primaryKey => {id};
}

class Orders extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get customerId => text().named('customer_id').nullable()();
  TextColumn get customerPhone => text().named('customer_phone')();
  TextColumn get customerName => text().named('customer_name').nullable()();
  TextColumn get agentId => text().named('agent_id').nullable()();
  TextColumn get courierId => text().named('courier_id').nullable()();
  TextColumn get cashierId => text().named('cashier_id').nullable()();
  
  IntColumn get basePrice => integer().named('base_price')();
  IntColumn get finalPrice => integer().named('final_price')();
  IntColumn get commissionAmount => integer().named('commission_amount')();
  IntColumn get deliveryFee => integer().named('delivery_fee').withDefault(const Constant(0))();
  TextColumn get currency => text()();
  
  TextColumn get status => text().withDefault(const Constant('RESERVED'))();
  TextColumn get deliveryType => text().named('delivery_type').withDefault(const Constant('PICKUP'))();
  TextColumn get paymentMethod => text().named('payment_method').nullable()();
  
  TextColumn get qrToken => text().named('qr_token')();
  TextColumn get magicLinkToken => text().named('magic_link_token')();
  DateTimeColumn get magicLinkExpires => dateTime().named('magic_link_expires')();
  
  DateTimeColumn get reservedAt => dateTime().named('reserved_at').withDefault(currentDateAndTime)();
  DateTimeColumn get expiresAt => dateTime().named('expires_at')();
  DateTimeColumn get paidAt => dateTime().named('paid_at').nullable()();
  DateTimeColumn get completedAt => dateTime().named('completed_at').nullable()();
  DateTimeColumn get cancelledAt => dateTime().named('cancelled_at').nullable()();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();
  
  TextColumn get deliveryAddress => text().named('delivery_address').nullable()();
  RealColumn get deliveryLat => real().named('delivery_lat').nullable()();
  RealColumn get deliveryLng => real().named('delivery_lng').nullable()();
  TextColumn get deliveryNotes => text().named('delivery_notes').nullable()();

  @override
  Set<Column> get primaryKey => {id};
}

class OrderItems extends Table {
  TextColumn get id => text()();
  TextColumn get orderId => text().named('order_id')();
  TextColumn get itemId => text().named('item_id')();
  IntColumn get quantity => integer().withDefault(const Constant(1))();
  IntColumn get unitPrice => integer().named('unit_price')();
  IntColumn get totalPrice => integer().named('total_price')();
  TextColumn get currency => text()();
  TextColumn get variantSku => text().named('variant_sku').nullable()();
  TextColumn get variantName => text().named('variant_name').nullable()();
  TextColumn get passengerData => text().named('passenger_data').nullable()(); // JSON
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class OrderEvents extends Table {
  TextColumn get id => text()();
  TextColumn get orderId => text().named('order_id')();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get fromStatus => text().named('from_status').nullable()();
  TextColumn get toStatus => text().named('to_status')();
  TextColumn get actorId => text().named('actor_id')();
  TextColumn get actorRole => text().named('actor_role')();
  TextColumn get note => text().nullable()();
  TextColumn get metadata => text().nullable()(); // JSON
  DateTimeColumn get deviceTimestamp => dateTime().named('device_timestamp')();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class Wallets extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get userId => text().named('user_id')();
  TextColumn get type => text()(); // COMMISSION, CASH
  TextColumn get currency => text()();
  IntColumn get balance => integer().withDefault(const Constant(0))();
  IntColumn get heldBalance => integer().named('held_balance').withDefault(const Constant(0))();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class WalletTransactions extends Table {
  TextColumn get id => text()();
  TextColumn get walletId => text().named('wallet_id')();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get userId => text().named('user_id')();
  TextColumn get type => text()();
  TextColumn get currency => text()();
  IntColumn get amount => integer()(); // Positive = credit, Negative = debit
  IntColumn get balanceAfter => integer().named('balance_after')();
  TextColumn get reason => text()();
  TextColumn get referenceId => text().named('reference_id').nullable()();
  TextColumn get referenceType => text().named('reference_type').nullable()();
  TextColumn get idempotencyKey => text().named('idempotency_key')();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class Settlements extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get requesterId => text().named('requester_id')();
  TextColumn get confirmerId => text().named('confirmer_id').nullable()();
  TextColumn get walletId => text().named('wallet_id')();
  IntColumn get amount => integer()();
  TextColumn get currency => text()();
  TextColumn get method => text()(); // TRANSFER, CASH
  TextColumn get status => text().withDefault(const Constant('REQUESTED'))();
  TextColumn get evidenceUrl => text().named('evidence_url').nullable()();
  TextColumn get confirmerNote => text().named('confirmer_note').nullable()();
  DateTimeColumn get requestedAt => dateTime().named('requested_at').withDefault(currentDateAndTime)();
  DateTimeColumn get markedPaidAt => dateTime().named('marked_paid_at').nullable()();
  DateTimeColumn get confirmedAt => dateTime().named('confirmed_at').nullable()();
  DateTimeColumn get cancelledAt => dateTime().named('cancelled_at').nullable()();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class ChatThreads extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get orderId => text().named('order_id').nullable()();
  TextColumn get title => text().nullable()();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class ChatParticipants extends Table {
  TextColumn get id => text()();
  TextColumn get threadId => text().named('thread_id')();
  TextColumn get userId => text().named('user_id')();
  TextColumn get role => text()(); // BUSINESS, AGENT, CUSTOMER
  DateTimeColumn get joinedAt => dateTime().named('joined_at').withDefault(currentDateAndTime)();
  DateTimeColumn get lastReadAt => dateTime().named('last_read_at').nullable()();

  @override
  Set<Column> get primaryKey => {id};
}

class ChatMessages extends Table {
  TextColumn get id => text()();
  TextColumn get threadId => text().named('thread_id')();
  TextColumn get senderId => text().named('sender_id')();
  TextColumn get content => text()();
  TextColumn get mediaUrl => text().named('media_url').nullable()();
  TextColumn get mediaType => text().named('media_type').nullable()();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class BroadcastMessages extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get senderId => text().named('sender_id')();
  TextColumn get title => text()();
  TextColumn get content => text()();
  TextColumn get mediaUrl => text().named('media_url').nullable()();
  DateTimeColumn get sentAt => dateTime().named('sent_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

// Sync queue for offline operations
class SyncQueue extends Table {
  IntColumn get id => integer().autoIncrement()();
  TextColumn get entityType => text().named('entity_type')();
  TextColumn get entityId => text().named('entity_id')();
  TextColumn get operation => text()(); // create, update, delete
  TextColumn get payloadJson => text().named('payload_json')();
  TextColumn get idempotencyKey => text().named('idempotency_key')();
  TextColumn get status => text().withDefault(const Constant('pending'))(); // pending, syncing, failed, done
  IntColumn get retryCount => integer().named('retry_count').withDefault(const Constant(0))();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get syncedAt => dateTime().named('synced_at').nullable()();

}

class SecurityEvents extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id').nullable()();
  TextColumn get userId => text().named('user_id').nullable()();
  TextColumn get eventType => text().named('event_type')();
  TextColumn get severity => text()(); // info, warning, critical
  TextColumn get description => text()();
  TextColumn get metadata => text().nullable()();
  TextColumn get ipAddress => text().named('ip_address').nullable()();
  TextColumn get userAgent => text().named('user_agent').nullable()();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

class ReputationScores extends Table {
  TextColumn get id => text()();
  TextColumn get businessId => text().named('business_id')();
  TextColumn get userId => text().named('user_id')();
  TextColumn get role => text()(); // AGENT, COURIER, OWNER
  RealColumn get paymentPunctuality => real().named('payment_punctuality').withDefault(const Constant(0.0))();
  RealColumn get conversionRate => real().named('conversion_rate').withDefault(const Constant(0.0))();
  RealColumn get closureRate => real().named('closure_rate').withDefault(const Constant(0.0))();
  IntColumn get avgResponseTime => integer().named('avg_response_time').withDefault(const Constant(0))();
  IntColumn get totalOrders => integer().named('total_orders').withDefault(const Constant(0))();
  IntColumn get completedOrders => integer().named('completed_orders').withDefault(const Constant(0))();
  IntColumn get expiredOrders => integer().named('expired_orders').withDefault(const Constant(0))();
  IntColumn get disputedSettlements => integer().named('disputed_settlements').withDefault(const Constant(0))();
  DateTimeColumn get calculatedAt => dateTime().named('calculated_at').withDefault(currentDateAndTime)();
  DateTimeColumn get createdAt => dateTime().named('created_at').withDefault(currentDateAndTime)();
  DateTimeColumn get updatedAt => dateTime().named('updated_at').withDefault(currentDateAndTime)();

  @override
  Set<Column> get primaryKey => {id};
}

// ============================================
// DATABASE CLASS
// ============================================

@DriftDatabase(tables: [
  Users,
  Businesses,
  BusinessMembers,
  Items,
  Orders,
  OrderItems,
  OrderEvents,
  Wallets,
  WalletTransactions,
  Settlements,
  ChatThreads,
  ChatParticipants,
  ChatMessages,
  BroadcastMessages,
  SyncQueue,
  SecurityEvents,
  ReputationScores,
])
class AppDatabase extends _$AppDatabase {
  AppDatabase() : super(_openConnection());

  @override
  int get schemaVersion => 1;

  @override
  MigrationStrategy get migration => MigrationStrategy(
    onCreate: (Migrator m) async {
      await m.createAll();
    },
    onUpgrade: (Migrator m, int from, int to) async {
      // Handle migrations here
    },
  );
}

LazyDatabase _openConnection() {
  return LazyDatabase(() async {
    final dbFolder = await getApplicationDocumentsDirectory();
    final file = File(p.join(dbFolder.path, 'nexored.sqlite'));
    return NativeDatabase.createInBackground(file);
  });
}