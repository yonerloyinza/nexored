// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'wallet_provider.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
    'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#adding-getters-and-methods-to-our-models');

/// @nodoc
mixin _$WalletSummary {
  String get id => throw _privateConstructorUsedError;
  String get type => throw _privateConstructorUsedError;
  String get currency => throw _privateConstructorUsedError;
  int get balance => throw _privateConstructorUsedError;
  int get heldBalance => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $WalletSummaryCopyWith<WalletSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $WalletSummaryCopyWith<$Res> {
  factory $WalletSummaryCopyWith(
          WalletSummary value, $Res Function(WalletSummary) then) =
      _$WalletSummaryCopyWithImpl<$Res, WalletSummary>;
  @useResult
  $Res call(
      {String id,
      String type,
      String currency,
      int balance,
      int heldBalance,
      DateTime createdAt,
      DateTime updatedAt});
}

/// @nodoc
class _$WalletSummaryCopyWithImpl<$Res, $Val extends WalletSummary>
    implements $WalletSummaryCopyWith<$Res> {
  _$WalletSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? type = null,
    Object? currency = null,
    Object? balance = null,
    Object? heldBalance = null,
    Object? createdAt = null,
    Object? updatedAt = null,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      type: null == type
          ? _value.type
          : type // ignore: cast_nullable_to_non_nullable
              as String,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      balance: null == balance
          ? _value.balance
          : balance // ignore: cast_nullable_to_non_nullable
              as int,
      heldBalance: null == heldBalance
          ? _value.heldBalance
          : heldBalance // ignore: cast_nullable_to_non_nullable
              as int,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$WalletSummaryImplCopyWith<$Res>
    implements $WalletSummaryCopyWith<$Res> {
  factory _$$WalletSummaryImplCopyWith(
          _$WalletSummaryImpl value, $Res Function(_$WalletSummaryImpl) then) =
      __$$WalletSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String type,
      String currency,
      int balance,
      int heldBalance,
      DateTime createdAt,
      DateTime updatedAt});
}

/// @nodoc
class __$$WalletSummaryImplCopyWithImpl<$Res>
    extends _$WalletSummaryCopyWithImpl<$Res, _$WalletSummaryImpl>
    implements _$$WalletSummaryImplCopyWith<$Res> {
  __$$WalletSummaryImplCopyWithImpl(
      _$WalletSummaryImpl _value, $Res Function(_$WalletSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? type = null,
    Object? currency = null,
    Object? balance = null,
    Object? heldBalance = null,
    Object? createdAt = null,
    Object? updatedAt = null,
  }) {
    return _then(_$WalletSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      type: null == type
          ? _value.type
          : type // ignore: cast_nullable_to_non_nullable
              as String,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      balance: null == balance
          ? _value.balance
          : balance // ignore: cast_nullable_to_non_nullable
              as int,
      heldBalance: null == heldBalance
          ? _value.heldBalance
          : heldBalance // ignore: cast_nullable_to_non_nullable
              as int,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ));
  }
}

/// @nodoc

class _$WalletSummaryImpl extends _WalletSummary {
  const _$WalletSummaryImpl(
      {required this.id,
      required this.type,
      required this.currency,
      required this.balance,
      required this.heldBalance,
      required this.createdAt,
      required this.updatedAt})
      : super._();

  @override
  final String id;
  @override
  final String type;
  @override
  final String currency;
  @override
  final int balance;
  @override
  final int heldBalance;
  @override
  final DateTime createdAt;
  @override
  final DateTime updatedAt;

  @override
  String toString() {
    return 'WalletSummary(id: $id, type: $type, currency: $currency, balance: $balance, heldBalance: $heldBalance, createdAt: $createdAt, updatedAt: $updatedAt)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$WalletSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.type, type) || other.type == type) &&
            (identical(other.currency, currency) ||
                other.currency == currency) &&
            (identical(other.balance, balance) || other.balance == balance) &&
            (identical(other.heldBalance, heldBalance) ||
                other.heldBalance == heldBalance) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt));
  }

  @override
  int get hashCode => Object.hash(runtimeType, id, type, currency, balance,
      heldBalance, createdAt, updatedAt);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$WalletSummaryImplCopyWith<_$WalletSummaryImpl> get copyWith =>
      __$$WalletSummaryImplCopyWithImpl<_$WalletSummaryImpl>(this, _$identity);
}

abstract class _WalletSummary extends WalletSummary {
  const factory _WalletSummary(
      {required final String id,
      required final String type,
      required final String currency,
      required final int balance,
      required final int heldBalance,
      required final DateTime createdAt,
      required final DateTime updatedAt}) = _$WalletSummaryImpl;
  const _WalletSummary._() : super._();

  @override
  String get id;
  @override
  String get type;
  @override
  String get currency;
  @override
  int get balance;
  @override
  int get heldBalance;
  @override
  DateTime get createdAt;
  @override
  DateTime get updatedAt;
  @override
  @JsonKey(ignore: true)
  _$$WalletSummaryImplCopyWith<_$WalletSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$WalletTransactionSummary {
  String get id => throw _privateConstructorUsedError;
  String get walletId => throw _privateConstructorUsedError;
  String get businessId => throw _privateConstructorUsedError;
  String get userId => throw _privateConstructorUsedError;
  String get type => throw _privateConstructorUsedError;
  String get currency => throw _privateConstructorUsedError;
  int get amount => throw _privateConstructorUsedError;
  int get balanceAfter => throw _privateConstructorUsedError;
  String get reason => throw _privateConstructorUsedError;
  String? get referenceId => throw _privateConstructorUsedError;
  String? get referenceType => throw _privateConstructorUsedError;
  String get idempotencyKey => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $WalletTransactionSummaryCopyWith<WalletTransactionSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $WalletTransactionSummaryCopyWith<$Res> {
  factory $WalletTransactionSummaryCopyWith(WalletTransactionSummary value,
          $Res Function(WalletTransactionSummary) then) =
      _$WalletTransactionSummaryCopyWithImpl<$Res, WalletTransactionSummary>;
  @useResult
  $Res call(
      {String id,
      String walletId,
      String businessId,
      String userId,
      String type,
      String currency,
      int amount,
      int balanceAfter,
      String reason,
      String? referenceId,
      String? referenceType,
      String idempotencyKey,
      DateTime createdAt});
}

/// @nodoc
class _$WalletTransactionSummaryCopyWithImpl<$Res,
        $Val extends WalletTransactionSummary>
    implements $WalletTransactionSummaryCopyWith<$Res> {
  _$WalletTransactionSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? walletId = null,
    Object? businessId = null,
    Object? userId = null,
    Object? type = null,
    Object? currency = null,
    Object? amount = null,
    Object? balanceAfter = null,
    Object? reason = null,
    Object? referenceId = freezed,
    Object? referenceType = freezed,
    Object? idempotencyKey = null,
    Object? createdAt = null,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      walletId: null == walletId
          ? _value.walletId
          : walletId // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      userId: null == userId
          ? _value.userId
          : userId // ignore: cast_nullable_to_non_nullable
              as String,
      type: null == type
          ? _value.type
          : type // ignore: cast_nullable_to_non_nullable
              as String,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      amount: null == amount
          ? _value.amount
          : amount // ignore: cast_nullable_to_non_nullable
              as int,
      balanceAfter: null == balanceAfter
          ? _value.balanceAfter
          : balanceAfter // ignore: cast_nullable_to_non_nullable
              as int,
      reason: null == reason
          ? _value.reason
          : reason // ignore: cast_nullable_to_non_nullable
              as String,
      referenceId: freezed == referenceId
          ? _value.referenceId
          : referenceId // ignore: cast_nullable_to_non_nullable
              as String?,
      referenceType: freezed == referenceType
          ? _value.referenceType
          : referenceType // ignore: cast_nullable_to_non_nullable
              as String?,
      idempotencyKey: null == idempotencyKey
          ? _value.idempotencyKey
          : idempotencyKey // ignore: cast_nullable_to_non_nullable
              as String,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$WalletTransactionSummaryImplCopyWith<$Res>
    implements $WalletTransactionSummaryCopyWith<$Res> {
  factory _$$WalletTransactionSummaryImplCopyWith(
          _$WalletTransactionSummaryImpl value,
          $Res Function(_$WalletTransactionSummaryImpl) then) =
      __$$WalletTransactionSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String walletId,
      String businessId,
      String userId,
      String type,
      String currency,
      int amount,
      int balanceAfter,
      String reason,
      String? referenceId,
      String? referenceType,
      String idempotencyKey,
      DateTime createdAt});
}

/// @nodoc
class __$$WalletTransactionSummaryImplCopyWithImpl<$Res>
    extends _$WalletTransactionSummaryCopyWithImpl<$Res,
        _$WalletTransactionSummaryImpl>
    implements _$$WalletTransactionSummaryImplCopyWith<$Res> {
  __$$WalletTransactionSummaryImplCopyWithImpl(
      _$WalletTransactionSummaryImpl _value,
      $Res Function(_$WalletTransactionSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? walletId = null,
    Object? businessId = null,
    Object? userId = null,
    Object? type = null,
    Object? currency = null,
    Object? amount = null,
    Object? balanceAfter = null,
    Object? reason = null,
    Object? referenceId = freezed,
    Object? referenceType = freezed,
    Object? idempotencyKey = null,
    Object? createdAt = null,
  }) {
    return _then(_$WalletTransactionSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      walletId: null == walletId
          ? _value.walletId
          : walletId // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      userId: null == userId
          ? _value.userId
          : userId // ignore: cast_nullable_to_non_nullable
              as String,
      type: null == type
          ? _value.type
          : type // ignore: cast_nullable_to_non_nullable
              as String,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      amount: null == amount
          ? _value.amount
          : amount // ignore: cast_nullable_to_non_nullable
              as int,
      balanceAfter: null == balanceAfter
          ? _value.balanceAfter
          : balanceAfter // ignore: cast_nullable_to_non_nullable
              as int,
      reason: null == reason
          ? _value.reason
          : reason // ignore: cast_nullable_to_non_nullable
              as String,
      referenceId: freezed == referenceId
          ? _value.referenceId
          : referenceId // ignore: cast_nullable_to_non_nullable
              as String?,
      referenceType: freezed == referenceType
          ? _value.referenceType
          : referenceType // ignore: cast_nullable_to_non_nullable
              as String?,
      idempotencyKey: null == idempotencyKey
          ? _value.idempotencyKey
          : idempotencyKey // ignore: cast_nullable_to_non_nullable
              as String,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ));
  }
}

/// @nodoc

class _$WalletTransactionSummaryImpl implements _WalletTransactionSummary {
  const _$WalletTransactionSummaryImpl(
      {required this.id,
      required this.walletId,
      required this.businessId,
      required this.userId,
      required this.type,
      required this.currency,
      required this.amount,
      required this.balanceAfter,
      required this.reason,
      this.referenceId,
      this.referenceType,
      required this.idempotencyKey,
      required this.createdAt});

  @override
  final String id;
  @override
  final String walletId;
  @override
  final String businessId;
  @override
  final String userId;
  @override
  final String type;
  @override
  final String currency;
  @override
  final int amount;
  @override
  final int balanceAfter;
  @override
  final String reason;
  @override
  final String? referenceId;
  @override
  final String? referenceType;
  @override
  final String idempotencyKey;
  @override
  final DateTime createdAt;

  @override
  String toString() {
    return 'WalletTransactionSummary(id: $id, walletId: $walletId, businessId: $businessId, userId: $userId, type: $type, currency: $currency, amount: $amount, balanceAfter: $balanceAfter, reason: $reason, referenceId: $referenceId, referenceType: $referenceType, idempotencyKey: $idempotencyKey, createdAt: $createdAt)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$WalletTransactionSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.walletId, walletId) ||
                other.walletId == walletId) &&
            (identical(other.businessId, businessId) ||
                other.businessId == businessId) &&
            (identical(other.userId, userId) || other.userId == userId) &&
            (identical(other.type, type) || other.type == type) &&
            (identical(other.currency, currency) ||
                other.currency == currency) &&
            (identical(other.amount, amount) || other.amount == amount) &&
            (identical(other.balanceAfter, balanceAfter) ||
                other.balanceAfter == balanceAfter) &&
            (identical(other.reason, reason) || other.reason == reason) &&
            (identical(other.referenceId, referenceId) ||
                other.referenceId == referenceId) &&
            (identical(other.referenceType, referenceType) ||
                other.referenceType == referenceType) &&
            (identical(other.idempotencyKey, idempotencyKey) ||
                other.idempotencyKey == idempotencyKey) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt));
  }

  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      walletId,
      businessId,
      userId,
      type,
      currency,
      amount,
      balanceAfter,
      reason,
      referenceId,
      referenceType,
      idempotencyKey,
      createdAt);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$WalletTransactionSummaryImplCopyWith<_$WalletTransactionSummaryImpl>
      get copyWith => __$$WalletTransactionSummaryImplCopyWithImpl<
          _$WalletTransactionSummaryImpl>(this, _$identity);
}

abstract class _WalletTransactionSummary implements WalletTransactionSummary {
  const factory _WalletTransactionSummary(
      {required final String id,
      required final String walletId,
      required final String businessId,
      required final String userId,
      required final String type,
      required final String currency,
      required final int amount,
      required final int balanceAfter,
      required final String reason,
      final String? referenceId,
      final String? referenceType,
      required final String idempotencyKey,
      required final DateTime createdAt}) = _$WalletTransactionSummaryImpl;

  @override
  String get id;
  @override
  String get walletId;
  @override
  String get businessId;
  @override
  String get userId;
  @override
  String get type;
  @override
  String get currency;
  @override
  int get amount;
  @override
  int get balanceAfter;
  @override
  String get reason;
  @override
  String? get referenceId;
  @override
  String? get referenceType;
  @override
  String get idempotencyKey;
  @override
  DateTime get createdAt;
  @override
  @JsonKey(ignore: true)
  _$$WalletTransactionSummaryImplCopyWith<_$WalletTransactionSummaryImpl>
      get copyWith => throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$SettlementSummary {
  String get id => throw _privateConstructorUsedError;
  String get businessId => throw _privateConstructorUsedError;
  String get requesterId => throw _privateConstructorUsedError;
  String? get confirmerId => throw _privateConstructorUsedError;
  String get walletId => throw _privateConstructorUsedError;
  int get amount => throw _privateConstructorUsedError;
  String get currency => throw _privateConstructorUsedError;
  String get method => throw _privateConstructorUsedError; // TRANSFER, CASH
  String get status =>
      throw _privateConstructorUsedError; // REQUESTED, MARKED_PAID, CONFIRMED, DISPUTED, CANCELLED
  String? get evidenceUrl => throw _privateConstructorUsedError;
  String? get confirmerNote => throw _privateConstructorUsedError;
  DateTime get requestedAt => throw _privateConstructorUsedError;
  DateTime? get markedPaidAt => throw _privateConstructorUsedError;
  DateTime? get confirmedAt => throw _privateConstructorUsedError;
  DateTime? get cancelledAt => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;
  String? get requesterName => throw _privateConstructorUsedError;
  String? get confirmerName => throw _privateConstructorUsedError;
  String? get walletType => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $SettlementSummaryCopyWith<SettlementSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $SettlementSummaryCopyWith<$Res> {
  factory $SettlementSummaryCopyWith(
          SettlementSummary value, $Res Function(SettlementSummary) then) =
      _$SettlementSummaryCopyWithImpl<$Res, SettlementSummary>;
  @useResult
  $Res call(
      {String id,
      String businessId,
      String requesterId,
      String? confirmerId,
      String walletId,
      int amount,
      String currency,
      String method,
      String status,
      String? evidenceUrl,
      String? confirmerNote,
      DateTime requestedAt,
      DateTime? markedPaidAt,
      DateTime? confirmedAt,
      DateTime? cancelledAt,
      DateTime createdAt,
      DateTime updatedAt,
      String? requesterName,
      String? confirmerName,
      String? walletType});
}

/// @nodoc
class _$SettlementSummaryCopyWithImpl<$Res, $Val extends SettlementSummary>
    implements $SettlementSummaryCopyWith<$Res> {
  _$SettlementSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? requesterId = null,
    Object? confirmerId = freezed,
    Object? walletId = null,
    Object? amount = null,
    Object? currency = null,
    Object? method = null,
    Object? status = null,
    Object? evidenceUrl = freezed,
    Object? confirmerNote = freezed,
    Object? requestedAt = null,
    Object? markedPaidAt = freezed,
    Object? confirmedAt = freezed,
    Object? cancelledAt = freezed,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? requesterName = freezed,
    Object? confirmerName = freezed,
    Object? walletType = freezed,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      requesterId: null == requesterId
          ? _value.requesterId
          : requesterId // ignore: cast_nullable_to_non_nullable
              as String,
      confirmerId: freezed == confirmerId
          ? _value.confirmerId
          : confirmerId // ignore: cast_nullable_to_non_nullable
              as String?,
      walletId: null == walletId
          ? _value.walletId
          : walletId // ignore: cast_nullable_to_non_nullable
              as String,
      amount: null == amount
          ? _value.amount
          : amount // ignore: cast_nullable_to_non_nullable
              as int,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      method: null == method
          ? _value.method
          : method // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _value.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      evidenceUrl: freezed == evidenceUrl
          ? _value.evidenceUrl
          : evidenceUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      confirmerNote: freezed == confirmerNote
          ? _value.confirmerNote
          : confirmerNote // ignore: cast_nullable_to_non_nullable
              as String?,
      requestedAt: null == requestedAt
          ? _value.requestedAt
          : requestedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      markedPaidAt: freezed == markedPaidAt
          ? _value.markedPaidAt
          : markedPaidAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      confirmedAt: freezed == confirmedAt
          ? _value.confirmedAt
          : confirmedAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      cancelledAt: freezed == cancelledAt
          ? _value.cancelledAt
          : cancelledAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      requesterName: freezed == requesterName
          ? _value.requesterName
          : requesterName // ignore: cast_nullable_to_non_nullable
              as String?,
      confirmerName: freezed == confirmerName
          ? _value.confirmerName
          : confirmerName // ignore: cast_nullable_to_non_nullable
              as String?,
      walletType: freezed == walletType
          ? _value.walletType
          : walletType // ignore: cast_nullable_to_non_nullable
              as String?,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$SettlementSummaryImplCopyWith<$Res>
    implements $SettlementSummaryCopyWith<$Res> {
  factory _$$SettlementSummaryImplCopyWith(_$SettlementSummaryImpl value,
          $Res Function(_$SettlementSummaryImpl) then) =
      __$$SettlementSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String businessId,
      String requesterId,
      String? confirmerId,
      String walletId,
      int amount,
      String currency,
      String method,
      String status,
      String? evidenceUrl,
      String? confirmerNote,
      DateTime requestedAt,
      DateTime? markedPaidAt,
      DateTime? confirmedAt,
      DateTime? cancelledAt,
      DateTime createdAt,
      DateTime updatedAt,
      String? requesterName,
      String? confirmerName,
      String? walletType});
}

/// @nodoc
class __$$SettlementSummaryImplCopyWithImpl<$Res>
    extends _$SettlementSummaryCopyWithImpl<$Res, _$SettlementSummaryImpl>
    implements _$$SettlementSummaryImplCopyWith<$Res> {
  __$$SettlementSummaryImplCopyWithImpl(_$SettlementSummaryImpl _value,
      $Res Function(_$SettlementSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? requesterId = null,
    Object? confirmerId = freezed,
    Object? walletId = null,
    Object? amount = null,
    Object? currency = null,
    Object? method = null,
    Object? status = null,
    Object? evidenceUrl = freezed,
    Object? confirmerNote = freezed,
    Object? requestedAt = null,
    Object? markedPaidAt = freezed,
    Object? confirmedAt = freezed,
    Object? cancelledAt = freezed,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? requesterName = freezed,
    Object? confirmerName = freezed,
    Object? walletType = freezed,
  }) {
    return _then(_$SettlementSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      requesterId: null == requesterId
          ? _value.requesterId
          : requesterId // ignore: cast_nullable_to_non_nullable
              as String,
      confirmerId: freezed == confirmerId
          ? _value.confirmerId
          : confirmerId // ignore: cast_nullable_to_non_nullable
              as String?,
      walletId: null == walletId
          ? _value.walletId
          : walletId // ignore: cast_nullable_to_non_nullable
              as String,
      amount: null == amount
          ? _value.amount
          : amount // ignore: cast_nullable_to_non_nullable
              as int,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      method: null == method
          ? _value.method
          : method // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _value.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      evidenceUrl: freezed == evidenceUrl
          ? _value.evidenceUrl
          : evidenceUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      confirmerNote: freezed == confirmerNote
          ? _value.confirmerNote
          : confirmerNote // ignore: cast_nullable_to_non_nullable
              as String?,
      requestedAt: null == requestedAt
          ? _value.requestedAt
          : requestedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      markedPaidAt: freezed == markedPaidAt
          ? _value.markedPaidAt
          : markedPaidAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      confirmedAt: freezed == confirmedAt
          ? _value.confirmedAt
          : confirmedAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      cancelledAt: freezed == cancelledAt
          ? _value.cancelledAt
          : cancelledAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      requesterName: freezed == requesterName
          ? _value.requesterName
          : requesterName // ignore: cast_nullable_to_non_nullable
              as String?,
      confirmerName: freezed == confirmerName
          ? _value.confirmerName
          : confirmerName // ignore: cast_nullable_to_non_nullable
              as String?,
      walletType: freezed == walletType
          ? _value.walletType
          : walletType // ignore: cast_nullable_to_non_nullable
              as String?,
    ));
  }
}

/// @nodoc

class _$SettlementSummaryImpl implements _SettlementSummary {
  const _$SettlementSummaryImpl(
      {required this.id,
      required this.businessId,
      required this.requesterId,
      this.confirmerId,
      required this.walletId,
      required this.amount,
      required this.currency,
      required this.method,
      required this.status,
      this.evidenceUrl,
      this.confirmerNote,
      required this.requestedAt,
      this.markedPaidAt,
      this.confirmedAt,
      this.cancelledAt,
      required this.createdAt,
      required this.updatedAt,
      this.requesterName,
      this.confirmerName,
      this.walletType});

  @override
  final String id;
  @override
  final String businessId;
  @override
  final String requesterId;
  @override
  final String? confirmerId;
  @override
  final String walletId;
  @override
  final int amount;
  @override
  final String currency;
  @override
  final String method;
// TRANSFER, CASH
  @override
  final String status;
// REQUESTED, MARKED_PAID, CONFIRMED, DISPUTED, CANCELLED
  @override
  final String? evidenceUrl;
  @override
  final String? confirmerNote;
  @override
  final DateTime requestedAt;
  @override
  final DateTime? markedPaidAt;
  @override
  final DateTime? confirmedAt;
  @override
  final DateTime? cancelledAt;
  @override
  final DateTime createdAt;
  @override
  final DateTime updatedAt;
  @override
  final String? requesterName;
  @override
  final String? confirmerName;
  @override
  final String? walletType;

  @override
  String toString() {
    return 'SettlementSummary(id: $id, businessId: $businessId, requesterId: $requesterId, confirmerId: $confirmerId, walletId: $walletId, amount: $amount, currency: $currency, method: $method, status: $status, evidenceUrl: $evidenceUrl, confirmerNote: $confirmerNote, requestedAt: $requestedAt, markedPaidAt: $markedPaidAt, confirmedAt: $confirmedAt, cancelledAt: $cancelledAt, createdAt: $createdAt, updatedAt: $updatedAt, requesterName: $requesterName, confirmerName: $confirmerName, walletType: $walletType)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$SettlementSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.businessId, businessId) ||
                other.businessId == businessId) &&
            (identical(other.requesterId, requesterId) ||
                other.requesterId == requesterId) &&
            (identical(other.confirmerId, confirmerId) ||
                other.confirmerId == confirmerId) &&
            (identical(other.walletId, walletId) ||
                other.walletId == walletId) &&
            (identical(other.amount, amount) || other.amount == amount) &&
            (identical(other.currency, currency) ||
                other.currency == currency) &&
            (identical(other.method, method) || other.method == method) &&
            (identical(other.status, status) || other.status == status) &&
            (identical(other.evidenceUrl, evidenceUrl) ||
                other.evidenceUrl == evidenceUrl) &&
            (identical(other.confirmerNote, confirmerNote) ||
                other.confirmerNote == confirmerNote) &&
            (identical(other.requestedAt, requestedAt) ||
                other.requestedAt == requestedAt) &&
            (identical(other.markedPaidAt, markedPaidAt) ||
                other.markedPaidAt == markedPaidAt) &&
            (identical(other.confirmedAt, confirmedAt) ||
                other.confirmedAt == confirmedAt) &&
            (identical(other.cancelledAt, cancelledAt) ||
                other.cancelledAt == cancelledAt) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt) &&
            (identical(other.requesterName, requesterName) ||
                other.requesterName == requesterName) &&
            (identical(other.confirmerName, confirmerName) ||
                other.confirmerName == confirmerName) &&
            (identical(other.walletType, walletType) ||
                other.walletType == walletType));
  }

  @override
  int get hashCode => Object.hashAll([
        runtimeType,
        id,
        businessId,
        requesterId,
        confirmerId,
        walletId,
        amount,
        currency,
        method,
        status,
        evidenceUrl,
        confirmerNote,
        requestedAt,
        markedPaidAt,
        confirmedAt,
        cancelledAt,
        createdAt,
        updatedAt,
        requesterName,
        confirmerName,
        walletType
      ]);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$SettlementSummaryImplCopyWith<_$SettlementSummaryImpl> get copyWith =>
      __$$SettlementSummaryImplCopyWithImpl<_$SettlementSummaryImpl>(
          this, _$identity);
}

abstract class _SettlementSummary implements SettlementSummary {
  const factory _SettlementSummary(
      {required final String id,
      required final String businessId,
      required final String requesterId,
      final String? confirmerId,
      required final String walletId,
      required final int amount,
      required final String currency,
      required final String method,
      required final String status,
      final String? evidenceUrl,
      final String? confirmerNote,
      required final DateTime requestedAt,
      final DateTime? markedPaidAt,
      final DateTime? confirmedAt,
      final DateTime? cancelledAt,
      required final DateTime createdAt,
      required final DateTime updatedAt,
      final String? requesterName,
      final String? confirmerName,
      final String? walletType}) = _$SettlementSummaryImpl;

  @override
  String get id;
  @override
  String get businessId;
  @override
  String get requesterId;
  @override
  String? get confirmerId;
  @override
  String get walletId;
  @override
  int get amount;
  @override
  String get currency;
  @override
  String get method;
  @override // TRANSFER, CASH
  String get status;
  @override // REQUESTED, MARKED_PAID, CONFIRMED, DISPUTED, CANCELLED
  String? get evidenceUrl;
  @override
  String? get confirmerNote;
  @override
  DateTime get requestedAt;
  @override
  DateTime? get markedPaidAt;
  @override
  DateTime? get confirmedAt;
  @override
  DateTime? get cancelledAt;
  @override
  DateTime get createdAt;
  @override
  DateTime get updatedAt;
  @override
  String? get requesterName;
  @override
  String? get confirmerName;
  @override
  String? get walletType;
  @override
  @JsonKey(ignore: true)
  _$$SettlementSummaryImplCopyWith<_$SettlementSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}
