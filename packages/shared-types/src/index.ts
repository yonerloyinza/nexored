// ============================================
// NEXORED Shared Types
// Single source of truth for DTOs, Socket.io events, Enums, Error codes
// ============================================

import { z } from 'zod';

// ============================================
// ENUMS (mirror Prisma enums)
// ============================================

export enum Role {
  OWNER = 'OWNER',
  CASHIER = 'CASHIER',
  AGENT = 'AGENT',
  COURIER = 'COURIER',
  CUSTOMER = 'CUSTOMER',
  SYSTEM = 'SYSTEM',
}

export enum BusinessMemberStatus {
  ACTIVE = 'ACTIVE',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  BLOCKED = 'BLOCKED',
}

export enum ItemType {
  PHYSICAL_PRODUCT = 'PHYSICAL_PRODUCT',
  TICKET_PASSAGE = 'TICKET_PASSAGE',
  RESTAURANT_PROMO = 'RESTAURANT_PROMO',
}

export enum ItemVisibility {
  PUBLIC = 'PUBLIC',
  APPROVAL_REQUIRED = 'APPROVAL_REQUIRED',
}

export enum OrderStatus {
  RESERVED = 'RESERVED',
  AT_COUNTER = 'AT_COUNTER',
  PAID = 'PAID',
  IN_TRANSIT = 'IN_TRANSIT',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum OrderDeliveryType {
  PICKUP = 'PICKUP',
  DELIVERY = 'DELIVERY',
}

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  TRANSFER = 'TRANSFER',
  WALLET = 'WALLET',
  COD = 'COD',
}

export enum WalletType {
  COMMISSION = 'COMMISSION',
  CASH = 'CASH',
}

export enum Currency {
  CUP = 'CUP',
  MLC = 'MLC',
  USD = 'USD',
  EUR = 'EUR',
}

export enum SettlementStatus {
  REQUESTED = 'REQUESTED',
  MARKED_PAID = 'MARKED_PAID',
  CONFIRMED = 'CONFIRMED',
  DISPUTED = 'DISPUTED',
  CANCELLED = 'CANCELLED',
}

export enum SettlementMethod {
  TRANSFER = 'TRANSFER',
  CASH = 'CASH',
}

export enum ScanType {
  PICKUP = 'PICKUP',
  DELIVERY = 'DELIVERY',
}

export enum ChatParticipantRole {
  BUSINESS = 'BUSINESS',
  AGENT = 'AGENT',
  CUSTOMER = 'CUSTOMER',
}

export enum SecurityEventType {
  LOGIN_SUCCESS = 'login_success',
  LOGIN_FAILED = 'login_failed',
  LOGOUT = 'logout',
  PASSWORD_CHANGED = 'password_changed',
  ROLE_CHANGED = 'role_changed',
  MEMBER_BLOCKED = 'member_blocked',
  SETTLEMENT_DISPUTED = 'settlement_disputed',
  QR_SCANNED = 'qr_scanned',
  UNAUTHORIZED_ACCESS = 'unauthorized_access',
  MAGIC_LINK_USED = 'magic_link_used',
  OTP_REQUESTED = 'otp_requested',
  OTP_VERIFIED = 'otp_verified',
  OTP_FAILED = 'otp_failed',
  WALLET_DISCREPANCY = 'wallet_discrepancy',
}

// ============================================
// ZOD SCHEMAS FOR VALIDATION
// ============================================

// Base schemas
export const UUIDSchema = z.string().uuid();
export const PhoneSchema = z.string().regex(/^\+?[1-9]\d{7,14}$/);
export const MinorUnitsSchema = z.number().int().nonnegative(); // Money in cents
export const TimestampSchema = z.string().datetime().or(z.date());

// Auth
export const LoginSchema = z.object({
  identifier: z.string().min(1), // email or phone
  password: z.string().min(8),
  rememberMe: z.boolean().optional(),
});

export const RefreshTokenSchema = z.object({
  refreshToken: z.string().optional(), // Can come from cookie
});

export const OtpRequestSchema = z.object({
  phone: PhoneSchema,
  purpose: z.enum(['login', 'history_access', 'phone_change']),
});

export const OtpVerifySchema = z.object({
  phone: PhoneSchema,
  code: z.string().regex(/^\d{4}$/),
  purpose: z.enum(['login', 'history_access', 'phone_change']),
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(8),
  newPassword: z.string().min(12).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/),
});

// Business
export const CreateBusinessSchema = z.object({
  name: z.string().min(2).max(128),
  slug: z.string().min(2).max(64).regex(/^[a-z0-9-]+$/),
  currencyList: z.array(z.nativeEnum(Currency)).min(1).default([Currency.CUP]),
  defaultTtlMinutes: z.number().int().positive().max(10080).default(120), // Max 1 week
  guaranteeDays: z.number().int().positive().max(90).default(7),
});

export const UpdateBusinessSchema = z.object({
  name: z.string().min(2).max(128).optional(),
  description: z.string().max(1000).optional(),
  logoUrl: z.string().url().optional(),
  coverUrl: z.string().url().optional(),
  address: z.string().max(256).optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  phone: PhoneSchema.optional(),
  email: z.string().email().optional(),
  website: z.string().url().optional(),
  timezone: z.string().max(64).optional(),
  currencyList: z.array(z.nativeEnum(Currency)).optional(),
  defaultTtlMinutes: z.number().int().positive().max(10080).optional(),
  guaranteeDays: z.number().int().positive().max(90).optional(),
  catalogVisibility: z.nativeEnum(ItemVisibility).optional(),
});

export const InviteMemberSchema = z.object({
  email: z.string().email(),
  role: z.nativeEnum(Role),
});

export const UpdateMemberSchema = z.object({
  role: z.nativeEnum(Role).optional(),
  status: z.nativeEnum(BusinessMemberStatus).optional(),
});

// Items
export const PhysicalProductVariantSchema = z.object({
  sku: z.string().max(64),
  name: z.string().max(128),
  priceAdjustment: z.number().int(), // Can be negative
  stock: z.number().int().nonnegative(),
});

export const PhysicalProductDetailsSchema = z.object({
  variants: z.array(PhysicalProductVariantSchema).min(1),
  images: z.array(z.string().url()).optional(),
});

export const TicketPassageFieldSchema = z.object({
  name: z.string().max(64),
  type: z.enum(['text', 'date', 'select', 'file']),
  required: z.boolean(),
  label: z.string().max(128).optional(),
  options: z.array(z.string()).optional(), // For select type
});

export const TicketPassageDetailsSchema = z.object({
  requiredFields: z.array(TicketPassageFieldSchema).min(1),
  ticketTemplateUrl: z.string().url().optional(),
});

export const RestaurantPromoDetailsSchema = z.object({
  benefitDescription: z.string().max(500),
  dailyCap: z.number().int().positive(),
  commissionType: z.enum(['FIXED', 'PERCENT']),
  commissionValue: z.number().nonnegative(), // Fixed amount or percentage
});

export const ItemDetailsSchema = z.union([
  PhysicalProductDetailsSchema,
  TicketPassageDetailsSchema,
  RestaurantPromoDetailsSchema,
]);

export const CreateItemSchema = z.object({
  type: z.nativeEnum(ItemType),
  name: z.string().min(2).max(128),
  description: z.string().max(2000).optional(),
  basePrice: MinorUnitsSchema,
  currency: z.nativeEnum(Currency),
  stockQuantity: z.number().int().nonnegative().default(0),
  ttlMinutes: z.number().int().positive().max(10080).optional(),
  visibility: z.nativeEnum(ItemVisibility).default(ItemVisibility.PUBLIC),
  details: ItemDetailsSchema,
  marketingImages: z.array(z.string().url()).optional(),
  marketingPdfUrl: z.string().url().optional(),
  marketingCopy: z.string().max(1000).optional(),
});

export const UpdateItemSchema = CreateItemSchema.partial().omit({ type: true });

// Orders
export const OrderItemInputSchema = z.object({
  itemId: UUIDSchema,
  quantity: z.number().int().positive(),
  variantSku: z.string().max(64).optional(),
});

export const CreateOrderSchema = z.object({
  items: z.array(OrderItemInputSchema).min(1),
  deliveryType: z.nativeEnum(OrderDeliveryType),
  customerPhone: PhoneSchema,
  customerName: z.string().max(128).optional(),
  deliveryAddress: z.string().max(500).optional(),
  deliveryLat: z.number().optional(),
  deliveryLng: z.number().optional(),
  notes: z.string().max(500).optional(),
  referralCode: z.string().max(32).optional(),
});

export const ScanQrSchema = z.object({
  qrToken: UUIDSchema,
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
});

export const PayOrderSchema = z.object({
  paymentMethod: z.nativeEnum(PaymentMethod),
  amountReceived: MinorUnitsSchema,
});

export const CancelOrderSchema = z.object({
  reason: z.string().max(500),
  actorRole: z.nativeEnum(Role),
});

export const DeliverOrderSchema = z.object({
  qrToken: UUIDSchema.optional(),
  pin: z.string().regex(/^\d{4}$/).optional(),
  collectedAmount: MinorUnitsSchema.optional(),
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
}).refine((data) => data.qrToken || data.pin, { message: 'Either qrToken or pin required' });

// Wallet & Settlements
export const RequestSettlementSchema = z.object({
  walletId: UUIDSchema,
  amount: MinorUnitsSchema.positive(),
  method: z.nativeEnum(SettlementMethod),
  evidenceUrl: z.string().url().optional(),
});

export const ConfirmSettlementSchema = z.object({
  confirmed: z.boolean(),
  note: z.string().max(500).optional(),
});

export const MarkSettlementPaidSchema = z.object({
  evidenceUrl: z.string().url().optional(),
});

export const DisputeSettlementSchema = z.object({
  reason: z.string().max(500),
});

// Chat
export const SendMessageSchema = z.object({
  content: z.string().min(1).max(5000),
  mediaUrl: z.string().url().optional(),
  mediaType: z.enum(['image', 'document']).optional(),
});

export const CreateBroadcastSchema = z.object({
  title: z.string().min(1).max(128),
  content: z.string().min(1).max(5000),
  mediaUrl: z.string().url().optional(),
});

// ============================================
// TYPE EXPORTS (inferred from Zod schemas)
// ============================================

export type LoginDto = z.infer<typeof LoginSchema>;
export type RefreshTokenDto = z.infer<typeof RefreshTokenSchema>;
export type OtpRequestDto = z.infer<typeof OtpRequestSchema>;
export type OtpVerifyDto = z.infer<typeof OtpVerifySchema>;
export type ChangePasswordDto = z.infer<typeof ChangePasswordSchema>;

export type CreateBusinessDto = z.infer<typeof CreateBusinessSchema>;
export type UpdateBusinessDto = z.infer<typeof UpdateBusinessSchema>;
export type InviteMemberDto = z.infer<typeof InviteMemberSchema>;
export type UpdateMemberDto = z.infer<typeof UpdateMemberSchema>;

export type PhysicalProductVariant = z.infer<typeof PhysicalProductVariantSchema>;
export type PhysicalProductDetails = z.infer<typeof PhysicalProductDetailsSchema>;
export type TicketPassageField = z.infer<typeof TicketPassageFieldSchema>;
export type TicketPassageDetails = z.infer<typeof TicketPassageDetailsSchema>;
export type RestaurantPromoDetails = z.infer<typeof RestaurantPromoDetailsSchema>;
export type ItemDetails = z.infer<typeof ItemDetailsSchema>;

export type CreateItemDto = z.infer<typeof CreateItemSchema>;
export type UpdateItemDto = z.infer<typeof UpdateItemSchema>;

export type OrderItemInput = z.infer<typeof OrderItemInputSchema>;
export type CreateOrderDto = z.infer<typeof CreateOrderSchema>;
export type ScanQrDto = z.infer<typeof ScanQrSchema>;
export type PayOrderDto = z.infer<typeof PayOrderSchema>;
export type CancelOrderDto = z.infer<typeof CancelOrderSchema>;
export type DeliverOrderDto = z.infer<typeof DeliverOrderSchema>;

export type RequestSettlementDto = z.infer<typeof RequestSettlementSchema>;
export type ConfirmSettlementDto = z.infer<typeof ConfirmSettlementSchema>;
export type MarkSettlementPaidDto = z.infer<typeof MarkSettlementPaidSchema>;
export type DisputeSettlementDto = z.infer<typeof DisputeSettlementSchema>;

export type SendMessageDto = z.infer<typeof SendMessageSchema>;
export type CreateBroadcastDto = z.infer<typeof CreateBroadcastSchema>;

// ============================================
// RESPONSE TYPES
// ============================================

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    cursor: string | null;
    hasMore: boolean;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}

// ============================================
// SOCKET.IO EVENT PAYLOADS
// ============================================

export interface OrderCreatedPayload {
  orderId: string;
  itemRef: string; // item name + type
  customerPhone: string;
  expiresAt: string;
  agentId?: string;
}

export interface OrderStatusChangedPayload {
  orderId: string;
  fromStatus: OrderStatus | null;
  toStatus: OrderStatus;
  actorId: string;
  actorRole: Role;
  timestamp: string;
}

export interface OrderScanPayload {
  orderId: string;
  scanType: ScanType;
  actorId: string;
  actorRole: Role;
  location?: { lat: number; lng: number };
}

export interface WalletUpdatedPayload {
  walletId: string;
  currency: Currency;
  balance: number;
  heldBalance: number;
  delta: number;
  reason: string;
  referenceId?: string;
}

export interface ChatMessagePayload {
  threadId: string;
  messageId: string;
  senderId: string;
  senderRole: ChatParticipantRole;
  content: string;
  mediaUrl?: string;
  createdAt: string;
}

export interface NotificationPayload {
  userId: string;
  type: 'order' | 'settlement' | 'chat' | 'broadcast';
  title: string;
  body: string;
  deepLink?: string;
}

export interface SettlementStatusPayload {
  settlementId: string;
  status: SettlementStatus;
  amount: number;
  currency: Currency;
  requesterId: string;
}

export interface BroadcastPayload {
  broadcastId: string;
  title: string;
  content: string;
  mediaUrl?: string;
  sentAt: string;
}

// Server -> Client events
export type ServerToClientEvents = {
  'order:created': (data: OrderCreatedPayload) => void;
  'order:status_changed': (data: OrderStatusChangedPayload) => void;
  'order:scan': (data: OrderScanPayload) => void;
  'wallet:updated': (data: WalletUpdatedPayload) => void;
  'chat:message': (data: ChatMessagePayload) => void;
  'notification:new': (data: NotificationPayload) => void;
  'settlement:status': (data: SettlementStatusPayload) => void;
  'broadcast:new': (data: BroadcastPayload) => void;
};

// Client -> Server events
export type ClientToServerEvents = {
  'chat:send': (data: { threadId: string; content: string; mediaUrl?: string }) => void;
  'order:ack_scan': (data: { orderId: string; scanType: ScanType; qrToken: string }) => void;
  'presence:heartbeat': () => void;
};

// ============================================
// ERROR CODES
// ============================================

export enum ErrorCode {
  UNAUTHORIZED = 'UNAUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  CONFLICT = 'CONFLICT',
  RATE_LIMITED = 'RATE_LIMITED',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  INSUFFICIENT_BALANCE = 'INSUFFICIENT_BALANCE',
  INVALID_TRANSITION = 'INVALID_TRANSITION',
  INVALID_QR = 'INVALID_QR',
  EXPIRED_ORDER = 'EXPIRED_ORDER',
  SETTLEMENT_INVALID_STATE = 'SETTLEMENT_INVALID_STATE',
  DUPLICATE_SCAN = 'DUPLICATE_SCAN',
}

export const ErrorCodeMessages: Record<ErrorCode, string> = {
  [ErrorCode.UNAUTHORIZED]: 'Authentication required',
  [ErrorCode.FORBIDDEN]: 'Insufficient permissions',
  [ErrorCode.NOT_FOUND]: 'Resource not found',
  [ErrorCode.VALIDATION_ERROR]: 'Invalid input data',
  [ErrorCode.CONFLICT]: 'Resource conflict',
  [ErrorCode.RATE_LIMITED]: 'Too many requests',
  [ErrorCode.INTERNAL_ERROR]: 'Internal server error',
  [ErrorCode.INSUFFICIENT_BALANCE]: 'Insufficient wallet balance',
  [ErrorCode.INVALID_TRANSITION]: 'Invalid order state transition',
  [ErrorCode.INVALID_QR]: 'Invalid or expired QR code',
  [ErrorCode.EXPIRED_ORDER]: 'Order has expired',
  [ErrorCode.SETTLEMENT_INVALID_STATE]: 'Settlement in invalid state for this action',
  [ErrorCode.DUPLICATE_SCAN]: 'QR code already scanned',
};

// ============================================
// CURRENCY HELPERS
// ============================================

export const CURRENCY_DECIMALS: Record<Currency, number> = {
  [Currency.CUP]: 2,
  [Currency.MLC]: 2,
  [Currency.USD]: 2,
  [Currency.EUR]: 2,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.CUP]: '₱',
  [Currency.MLC]: 'MLC',
  [Currency.USD]: '$',
  [Currency.EUR]: '€',
};

export function formatMoney(minorUnits: number, currency: Currency): string {
  const decimals = CURRENCY_DECIMALS[currency];
  const major = minorUnits / Math.pow(10, decimals);
  return `${CURRENCY_SYMBOLS[currency]}${major.toFixed(decimals)}`;
}

export function parseMoney(major: string, currency: Currency): number {
  const decimals = CURRENCY_DECIMALS[currency];
  return Math.round(parseFloat(major) * Math.pow(10, decimals));
}

// ============================================
// VALID STATE TRANSITIONS
// ============================================

export const VALID_TRANSITIONS: Record<OrderStatus, { to: OrderStatus; roles: Role[]; deliveryType?: OrderDeliveryType }[]> = {
  [OrderStatus.RESERVED]: [
    { to: OrderStatus.AT_COUNTER, roles: [Role.CASHIER], deliveryType: OrderDeliveryType.PICKUP },
    { to: OrderStatus.EXPIRED, roles: ['SYSTEM' as any] },
    { to: OrderStatus.CANCELLED, roles: [Role.CUSTOMER, Role.CASHIER, Role.AGENT, Role.OWNER] },
  ],
  [OrderStatus.AT_COUNTER]: [
    { to: OrderStatus.PAID, roles: [Role.CASHIER] },
    { to: OrderStatus.CANCELLED, roles: [Role.CASHIER, Role.CUSTOMER, Role.AGENT, Role.OWNER] },
  ],
  [OrderStatus.PAID]: [
    { to: OrderStatus.IN_TRANSIT, roles: [Role.COURIER], deliveryType: OrderDeliveryType.DELIVERY },
    { to: OrderStatus.COMPLETED, roles: [Role.CASHIER], deliveryType: OrderDeliveryType.PICKUP },
  ],
  [OrderStatus.IN_TRANSIT]: [
    { to: OrderStatus.COMPLETED, roles: [Role.COURIER] },
    { to: OrderStatus.CANCELLED, roles: [Role.COURIER, Role.OWNER, Role.CASHIER] },
  ],
  [OrderStatus.COMPLETED]: [],
  [OrderStatus.EXPIRED]: [],
  [OrderStatus.CANCELLED]: [],
};

export function isValidTransition(
  from: OrderStatus,
  to: OrderStatus,
  role: Role,
  deliveryType?: OrderDeliveryType,
): boolean {
  const transitions = VALID_TRANSITIONS[from];
  if (!transitions) return false;
  return transitions.some((t) => t.to === to && t.roles.includes(role) && (!t.deliveryType || t.deliveryType === deliveryType));
}