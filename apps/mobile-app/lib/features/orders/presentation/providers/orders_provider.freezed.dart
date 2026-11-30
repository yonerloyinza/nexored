// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'orders_provider.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
    'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#adding-getters-and-methods-to-our-models');

/// @nodoc
mixin _$OrderSummary {
  String get id => throw _privateConstructorUsedError;
  String get businessId => throw _privateConstructorUsedError;
  String? get customerId => throw _privateConstructorUsedError;
  String get customerPhone => throw _privateConstructorUsedError;
  String? get customerName => throw _privateConstructorUsedError;
  String? get agentId => throw _privateConstructorUsedError;
  String? get courierId => throw _privateConstructorUsedError;
  String? get cashierId => throw _privateConstructorUsedError;
  int get basePrice => throw _privateConstructorUsedError;
  int get finalPrice => throw _privateConstructorUsedError;
  int get commissionAmount => throw _privateConstructorUsedError;
  int get deliveryFee => throw _privateConstructorUsedError;
  String get currency => throw _privateConstructorUsedError;
  String get status => throw _privateConstructorUsedError;
  String get deliveryType => throw _privateConstructorUsedError;
  String? get paymentMethod => throw _privateConstructorUsedError;
  String get qrToken => throw _privateConstructorUsedError;
  String get magicLinkToken => throw _privateConstructorUsedError;
  DateTime get magicLinkExpires => throw _privateConstructorUsedError;
  DateTime get expiresAt => throw _privateConstructorUsedError;
  DateTime? get reservedAt => throw _privateConstructorUsedError;
  DateTime? get paidAt => throw _privateConstructorUsedError;
  DateTime? get completedAt => throw _privateConstructorUsedError;
  DateTime? get cancelledAt => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;
  String? get deliveryAddress => throw _privateConstructorUsedError;
  double? get deliveryLat => throw _privateConstructorUsedError;
  double? get deliveryLng => throw _privateConstructorUsedError;
  String? get deliveryNotes => throw _privateConstructorUsedError;
  List<OrderItemSummary> get items => throw _privateConstructorUsedError;
  List<OrderEventSummary>? get events => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $OrderSummaryCopyWith<OrderSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $OrderSummaryCopyWith<$Res> {
  factory $OrderSummaryCopyWith(
          OrderSummary value, $Res Function(OrderSummary) then) =
      _$OrderSummaryCopyWithImpl<$Res, OrderSummary>;
  @useResult
  $Res call(
      {String id,
      String businessId,
      String? customerId,
      String customerPhone,
      String? customerName,
      String? agentId,
      String? courierId,
      String? cashierId,
      int basePrice,
      int finalPrice,
      int commissionAmount,
      int deliveryFee,
      String currency,
      String status,
      String deliveryType,
      String? paymentMethod,
      String qrToken,
      String magicLinkToken,
      DateTime magicLinkExpires,
      DateTime expiresAt,
      DateTime? reservedAt,
      DateTime? paidAt,
      DateTime? completedAt,
      DateTime? cancelledAt,
      DateTime createdAt,
      DateTime updatedAt,
      String? deliveryAddress,
      double? deliveryLat,
      double? deliveryLng,
      String? deliveryNotes,
      List<OrderItemSummary> items,
      List<OrderEventSummary>? events});
}

/// @nodoc
class _$OrderSummaryCopyWithImpl<$Res, $Val extends OrderSummary>
    implements $OrderSummaryCopyWith<$Res> {
  _$OrderSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? customerId = freezed,
    Object? customerPhone = null,
    Object? customerName = freezed,
    Object? agentId = freezed,
    Object? courierId = freezed,
    Object? cashierId = freezed,
    Object? basePrice = null,
    Object? finalPrice = null,
    Object? commissionAmount = null,
    Object? deliveryFee = null,
    Object? currency = null,
    Object? status = null,
    Object? deliveryType = null,
    Object? paymentMethod = freezed,
    Object? qrToken = null,
    Object? magicLinkToken = null,
    Object? magicLinkExpires = null,
    Object? expiresAt = null,
    Object? reservedAt = freezed,
    Object? paidAt = freezed,
    Object? completedAt = freezed,
    Object? cancelledAt = freezed,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? deliveryAddress = freezed,
    Object? deliveryLat = freezed,
    Object? deliveryLng = freezed,
    Object? deliveryNotes = freezed,
    Object? items = null,
    Object? events = freezed,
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
      customerId: freezed == customerId
          ? _value.customerId
          : customerId // ignore: cast_nullable_to_non_nullable
              as String?,
      customerPhone: null == customerPhone
          ? _value.customerPhone
          : customerPhone // ignore: cast_nullable_to_non_nullable
              as String,
      customerName: freezed == customerName
          ? _value.customerName
          : customerName // ignore: cast_nullable_to_non_nullable
              as String?,
      agentId: freezed == agentId
          ? _value.agentId
          : agentId // ignore: cast_nullable_to_non_nullable
              as String?,
      courierId: freezed == courierId
          ? _value.courierId
          : courierId // ignore: cast_nullable_to_non_nullable
              as String?,
      cashierId: freezed == cashierId
          ? _value.cashierId
          : cashierId // ignore: cast_nullable_to_non_nullable
              as String?,
      basePrice: null == basePrice
          ? _value.basePrice
          : basePrice // ignore: cast_nullable_to_non_nullable
              as int,
      finalPrice: null == finalPrice
          ? _value.finalPrice
          : finalPrice // ignore: cast_nullable_to_non_nullable
              as int,
      commissionAmount: null == commissionAmount
          ? _value.commissionAmount
          : commissionAmount // ignore: cast_nullable_to_non_nullable
              as int,
      deliveryFee: null == deliveryFee
          ? _value.deliveryFee
          : deliveryFee // ignore: cast_nullable_to_non_nullable
              as int,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _value.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      deliveryType: null == deliveryType
          ? _value.deliveryType
          : deliveryType // ignore: cast_nullable_to_non_nullable
              as String,
      paymentMethod: freezed == paymentMethod
          ? _value.paymentMethod
          : paymentMethod // ignore: cast_nullable_to_non_nullable
              as String?,
      qrToken: null == qrToken
          ? _value.qrToken
          : qrToken // ignore: cast_nullable_to_non_nullable
              as String,
      magicLinkToken: null == magicLinkToken
          ? _value.magicLinkToken
          : magicLinkToken // ignore: cast_nullable_to_non_nullable
              as String,
      magicLinkExpires: null == magicLinkExpires
          ? _value.magicLinkExpires
          : magicLinkExpires // ignore: cast_nullable_to_non_nullable
              as DateTime,
      expiresAt: null == expiresAt
          ? _value.expiresAt
          : expiresAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      reservedAt: freezed == reservedAt
          ? _value.reservedAt
          : reservedAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      paidAt: freezed == paidAt
          ? _value.paidAt
          : paidAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      completedAt: freezed == completedAt
          ? _value.completedAt
          : completedAt // ignore: cast_nullable_to_non_nullable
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
      deliveryAddress: freezed == deliveryAddress
          ? _value.deliveryAddress
          : deliveryAddress // ignore: cast_nullable_to_non_nullable
              as String?,
      deliveryLat: freezed == deliveryLat
          ? _value.deliveryLat
          : deliveryLat // ignore: cast_nullable_to_non_nullable
              as double?,
      deliveryLng: freezed == deliveryLng
          ? _value.deliveryLng
          : deliveryLng // ignore: cast_nullable_to_non_nullable
              as double?,
      deliveryNotes: freezed == deliveryNotes
          ? _value.deliveryNotes
          : deliveryNotes // ignore: cast_nullable_to_non_nullable
              as String?,
      items: null == items
          ? _value.items
          : items // ignore: cast_nullable_to_non_nullable
              as List<OrderItemSummary>,
      events: freezed == events
          ? _value.events
          : events // ignore: cast_nullable_to_non_nullable
              as List<OrderEventSummary>?,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$OrderSummaryImplCopyWith<$Res>
    implements $OrderSummaryCopyWith<$Res> {
  factory _$$OrderSummaryImplCopyWith(
          _$OrderSummaryImpl value, $Res Function(_$OrderSummaryImpl) then) =
      __$$OrderSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String businessId,
      String? customerId,
      String customerPhone,
      String? customerName,
      String? agentId,
      String? courierId,
      String? cashierId,
      int basePrice,
      int finalPrice,
      int commissionAmount,
      int deliveryFee,
      String currency,
      String status,
      String deliveryType,
      String? paymentMethod,
      String qrToken,
      String magicLinkToken,
      DateTime magicLinkExpires,
      DateTime expiresAt,
      DateTime? reservedAt,
      DateTime? paidAt,
      DateTime? completedAt,
      DateTime? cancelledAt,
      DateTime createdAt,
      DateTime updatedAt,
      String? deliveryAddress,
      double? deliveryLat,
      double? deliveryLng,
      String? deliveryNotes,
      List<OrderItemSummary> items,
      List<OrderEventSummary>? events});
}

/// @nodoc
class __$$OrderSummaryImplCopyWithImpl<$Res>
    extends _$OrderSummaryCopyWithImpl<$Res, _$OrderSummaryImpl>
    implements _$$OrderSummaryImplCopyWith<$Res> {
  __$$OrderSummaryImplCopyWithImpl(
      _$OrderSummaryImpl _value, $Res Function(_$OrderSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? customerId = freezed,
    Object? customerPhone = null,
    Object? customerName = freezed,
    Object? agentId = freezed,
    Object? courierId = freezed,
    Object? cashierId = freezed,
    Object? basePrice = null,
    Object? finalPrice = null,
    Object? commissionAmount = null,
    Object? deliveryFee = null,
    Object? currency = null,
    Object? status = null,
    Object? deliveryType = null,
    Object? paymentMethod = freezed,
    Object? qrToken = null,
    Object? magicLinkToken = null,
    Object? magicLinkExpires = null,
    Object? expiresAt = null,
    Object? reservedAt = freezed,
    Object? paidAt = freezed,
    Object? completedAt = freezed,
    Object? cancelledAt = freezed,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? deliveryAddress = freezed,
    Object? deliveryLat = freezed,
    Object? deliveryLng = freezed,
    Object? deliveryNotes = freezed,
    Object? items = null,
    Object? events = freezed,
  }) {
    return _then(_$OrderSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      customerId: freezed == customerId
          ? _value.customerId
          : customerId // ignore: cast_nullable_to_non_nullable
              as String?,
      customerPhone: null == customerPhone
          ? _value.customerPhone
          : customerPhone // ignore: cast_nullable_to_non_nullable
              as String,
      customerName: freezed == customerName
          ? _value.customerName
          : customerName // ignore: cast_nullable_to_non_nullable
              as String?,
      agentId: freezed == agentId
          ? _value.agentId
          : agentId // ignore: cast_nullable_to_non_nullable
              as String?,
      courierId: freezed == courierId
          ? _value.courierId
          : courierId // ignore: cast_nullable_to_non_nullable
              as String?,
      cashierId: freezed == cashierId
          ? _value.cashierId
          : cashierId // ignore: cast_nullable_to_non_nullable
              as String?,
      basePrice: null == basePrice
          ? _value.basePrice
          : basePrice // ignore: cast_nullable_to_non_nullable
              as int,
      finalPrice: null == finalPrice
          ? _value.finalPrice
          : finalPrice // ignore: cast_nullable_to_non_nullable
              as int,
      commissionAmount: null == commissionAmount
          ? _value.commissionAmount
          : commissionAmount // ignore: cast_nullable_to_non_nullable
              as int,
      deliveryFee: null == deliveryFee
          ? _value.deliveryFee
          : deliveryFee // ignore: cast_nullable_to_non_nullable
              as int,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _value.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      deliveryType: null == deliveryType
          ? _value.deliveryType
          : deliveryType // ignore: cast_nullable_to_non_nullable
              as String,
      paymentMethod: freezed == paymentMethod
          ? _value.paymentMethod
          : paymentMethod // ignore: cast_nullable_to_non_nullable
              as String?,
      qrToken: null == qrToken
          ? _value.qrToken
          : qrToken // ignore: cast_nullable_to_non_nullable
              as String,
      magicLinkToken: null == magicLinkToken
          ? _value.magicLinkToken
          : magicLinkToken // ignore: cast_nullable_to_non_nullable
              as String,
      magicLinkExpires: null == magicLinkExpires
          ? _value.magicLinkExpires
          : magicLinkExpires // ignore: cast_nullable_to_non_nullable
              as DateTime,
      expiresAt: null == expiresAt
          ? _value.expiresAt
          : expiresAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      reservedAt: freezed == reservedAt
          ? _value.reservedAt
          : reservedAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      paidAt: freezed == paidAt
          ? _value.paidAt
          : paidAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      completedAt: freezed == completedAt
          ? _value.completedAt
          : completedAt // ignore: cast_nullable_to_non_nullable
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
      deliveryAddress: freezed == deliveryAddress
          ? _value.deliveryAddress
          : deliveryAddress // ignore: cast_nullable_to_non_nullable
              as String?,
      deliveryLat: freezed == deliveryLat
          ? _value.deliveryLat
          : deliveryLat // ignore: cast_nullable_to_non_nullable
              as double?,
      deliveryLng: freezed == deliveryLng
          ? _value.deliveryLng
          : deliveryLng // ignore: cast_nullable_to_non_nullable
              as double?,
      deliveryNotes: freezed == deliveryNotes
          ? _value.deliveryNotes
          : deliveryNotes // ignore: cast_nullable_to_non_nullable
              as String?,
      items: null == items
          ? _value._items
          : items // ignore: cast_nullable_to_non_nullable
              as List<OrderItemSummary>,
      events: freezed == events
          ? _value._events
          : events // ignore: cast_nullable_to_non_nullable
              as List<OrderEventSummary>?,
    ));
  }
}

/// @nodoc

class _$OrderSummaryImpl implements _OrderSummary {
  const _$OrderSummaryImpl(
      {required this.id,
      required this.businessId,
      this.customerId,
      required this.customerPhone,
      this.customerName,
      this.agentId,
      this.courierId,
      this.cashierId,
      required this.basePrice,
      required this.finalPrice,
      required this.commissionAmount,
      required this.deliveryFee,
      required this.currency,
      required this.status,
      required this.deliveryType,
      this.paymentMethod,
      required this.qrToken,
      required this.magicLinkToken,
      required this.magicLinkExpires,
      required this.expiresAt,
      this.reservedAt,
      this.paidAt,
      this.completedAt,
      this.cancelledAt,
      required this.createdAt,
      required this.updatedAt,
      this.deliveryAddress,
      this.deliveryLat,
      this.deliveryLng,
      this.deliveryNotes,
      required final List<OrderItemSummary> items,
      final List<OrderEventSummary>? events})
      : _items = items,
        _events = events;

  @override
  final String id;
  @override
  final String businessId;
  @override
  final String? customerId;
  @override
  final String customerPhone;
  @override
  final String? customerName;
  @override
  final String? agentId;
  @override
  final String? courierId;
  @override
  final String? cashierId;
  @override
  final int basePrice;
  @override
  final int finalPrice;
  @override
  final int commissionAmount;
  @override
  final int deliveryFee;
  @override
  final String currency;
  @override
  final String status;
  @override
  final String deliveryType;
  @override
  final String? paymentMethod;
  @override
  final String qrToken;
  @override
  final String magicLinkToken;
  @override
  final DateTime magicLinkExpires;
  @override
  final DateTime expiresAt;
  @override
  final DateTime? reservedAt;
  @override
  final DateTime? paidAt;
  @override
  final DateTime? completedAt;
  @override
  final DateTime? cancelledAt;
  @override
  final DateTime createdAt;
  @override
  final DateTime updatedAt;
  @override
  final String? deliveryAddress;
  @override
  final double? deliveryLat;
  @override
  final double? deliveryLng;
  @override
  final String? deliveryNotes;
  final List<OrderItemSummary> _items;
  @override
  List<OrderItemSummary> get items {
    if (_items is EqualUnmodifiableListView) return _items;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_items);
  }

  final List<OrderEventSummary>? _events;
  @override
  List<OrderEventSummary>? get events {
    final value = _events;
    if (value == null) return null;
    if (_events is EqualUnmodifiableListView) return _events;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(value);
  }

  @override
  String toString() {
    return 'OrderSummary(id: $id, businessId: $businessId, customerId: $customerId, customerPhone: $customerPhone, customerName: $customerName, agentId: $agentId, courierId: $courierId, cashierId: $cashierId, basePrice: $basePrice, finalPrice: $finalPrice, commissionAmount: $commissionAmount, deliveryFee: $deliveryFee, currency: $currency, status: $status, deliveryType: $deliveryType, paymentMethod: $paymentMethod, qrToken: $qrToken, magicLinkToken: $magicLinkToken, magicLinkExpires: $magicLinkExpires, expiresAt: $expiresAt, reservedAt: $reservedAt, paidAt: $paidAt, completedAt: $completedAt, cancelledAt: $cancelledAt, createdAt: $createdAt, updatedAt: $updatedAt, deliveryAddress: $deliveryAddress, deliveryLat: $deliveryLat, deliveryLng: $deliveryLng, deliveryNotes: $deliveryNotes, items: $items, events: $events)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$OrderSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.businessId, businessId) ||
                other.businessId == businessId) &&
            (identical(other.customerId, customerId) ||
                other.customerId == customerId) &&
            (identical(other.customerPhone, customerPhone) ||
                other.customerPhone == customerPhone) &&
            (identical(other.customerName, customerName) ||
                other.customerName == customerName) &&
            (identical(other.agentId, agentId) || other.agentId == agentId) &&
            (identical(other.courierId, courierId) ||
                other.courierId == courierId) &&
            (identical(other.cashierId, cashierId) ||
                other.cashierId == cashierId) &&
            (identical(other.basePrice, basePrice) ||
                other.basePrice == basePrice) &&
            (identical(other.finalPrice, finalPrice) ||
                other.finalPrice == finalPrice) &&
            (identical(other.commissionAmount, commissionAmount) ||
                other.commissionAmount == commissionAmount) &&
            (identical(other.deliveryFee, deliveryFee) ||
                other.deliveryFee == deliveryFee) &&
            (identical(other.currency, currency) ||
                other.currency == currency) &&
            (identical(other.status, status) || other.status == status) &&
            (identical(other.deliveryType, deliveryType) ||
                other.deliveryType == deliveryType) &&
            (identical(other.paymentMethod, paymentMethod) ||
                other.paymentMethod == paymentMethod) &&
            (identical(other.qrToken, qrToken) || other.qrToken == qrToken) &&
            (identical(other.magicLinkToken, magicLinkToken) ||
                other.magicLinkToken == magicLinkToken) &&
            (identical(other.magicLinkExpires, magicLinkExpires) ||
                other.magicLinkExpires == magicLinkExpires) &&
            (identical(other.expiresAt, expiresAt) ||
                other.expiresAt == expiresAt) &&
            (identical(other.reservedAt, reservedAt) ||
                other.reservedAt == reservedAt) &&
            (identical(other.paidAt, paidAt) || other.paidAt == paidAt) &&
            (identical(other.completedAt, completedAt) ||
                other.completedAt == completedAt) &&
            (identical(other.cancelledAt, cancelledAt) ||
                other.cancelledAt == cancelledAt) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt) &&
            (identical(other.deliveryAddress, deliveryAddress) ||
                other.deliveryAddress == deliveryAddress) &&
            (identical(other.deliveryLat, deliveryLat) ||
                other.deliveryLat == deliveryLat) &&
            (identical(other.deliveryLng, deliveryLng) ||
                other.deliveryLng == deliveryLng) &&
            (identical(other.deliveryNotes, deliveryNotes) ||
                other.deliveryNotes == deliveryNotes) &&
            const DeepCollectionEquality().equals(other._items, _items) &&
            const DeepCollectionEquality().equals(other._events, _events));
  }

  @override
  int get hashCode => Object.hashAll([
        runtimeType,
        id,
        businessId,
        customerId,
        customerPhone,
        customerName,
        agentId,
        courierId,
        cashierId,
        basePrice,
        finalPrice,
        commissionAmount,
        deliveryFee,
        currency,
        status,
        deliveryType,
        paymentMethod,
        qrToken,
        magicLinkToken,
        magicLinkExpires,
        expiresAt,
        reservedAt,
        paidAt,
        completedAt,
        cancelledAt,
        createdAt,
        updatedAt,
        deliveryAddress,
        deliveryLat,
        deliveryLng,
        deliveryNotes,
        const DeepCollectionEquality().hash(_items),
        const DeepCollectionEquality().hash(_events)
      ]);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$OrderSummaryImplCopyWith<_$OrderSummaryImpl> get copyWith =>
      __$$OrderSummaryImplCopyWithImpl<_$OrderSummaryImpl>(this, _$identity);
}

abstract class _OrderSummary implements OrderSummary {
  const factory _OrderSummary(
      {required final String id,
      required final String businessId,
      final String? customerId,
      required final String customerPhone,
      final String? customerName,
      final String? agentId,
      final String? courierId,
      final String? cashierId,
      required final int basePrice,
      required final int finalPrice,
      required final int commissionAmount,
      required final int deliveryFee,
      required final String currency,
      required final String status,
      required final String deliveryType,
      final String? paymentMethod,
      required final String qrToken,
      required final String magicLinkToken,
      required final DateTime magicLinkExpires,
      required final DateTime expiresAt,
      final DateTime? reservedAt,
      final DateTime? paidAt,
      final DateTime? completedAt,
      final DateTime? cancelledAt,
      required final DateTime createdAt,
      required final DateTime updatedAt,
      final String? deliveryAddress,
      final double? deliveryLat,
      final double? deliveryLng,
      final String? deliveryNotes,
      required final List<OrderItemSummary> items,
      final List<OrderEventSummary>? events}) = _$OrderSummaryImpl;

  @override
  String get id;
  @override
  String get businessId;
  @override
  String? get customerId;
  @override
  String get customerPhone;
  @override
  String? get customerName;
  @override
  String? get agentId;
  @override
  String? get courierId;
  @override
  String? get cashierId;
  @override
  int get basePrice;
  @override
  int get finalPrice;
  @override
  int get commissionAmount;
  @override
  int get deliveryFee;
  @override
  String get currency;
  @override
  String get status;
  @override
  String get deliveryType;
  @override
  String? get paymentMethod;
  @override
  String get qrToken;
  @override
  String get magicLinkToken;
  @override
  DateTime get magicLinkExpires;
  @override
  DateTime get expiresAt;
  @override
  DateTime? get reservedAt;
  @override
  DateTime? get paidAt;
  @override
  DateTime? get completedAt;
  @override
  DateTime? get cancelledAt;
  @override
  DateTime get createdAt;
  @override
  DateTime get updatedAt;
  @override
  String? get deliveryAddress;
  @override
  double? get deliveryLat;
  @override
  double? get deliveryLng;
  @override
  String? get deliveryNotes;
  @override
  List<OrderItemSummary> get items;
  @override
  List<OrderEventSummary>? get events;
  @override
  @JsonKey(ignore: true)
  _$$OrderSummaryImplCopyWith<_$OrderSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$OrderItemSummary {
  String get id => throw _privateConstructorUsedError;
  String get itemId => throw _privateConstructorUsedError;
  int get quantity => throw _privateConstructorUsedError;
  int get unitPrice => throw _privateConstructorUsedError;
  int get totalPrice => throw _privateConstructorUsedError;
  String get currency => throw _privateConstructorUsedError;
  String? get variantSku => throw _privateConstructorUsedError;
  String? get variantName => throw _privateConstructorUsedError;
  String? get passengerData => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  String? get itemName => throw _privateConstructorUsedError;
  String? get itemType => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $OrderItemSummaryCopyWith<OrderItemSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $OrderItemSummaryCopyWith<$Res> {
  factory $OrderItemSummaryCopyWith(
          OrderItemSummary value, $Res Function(OrderItemSummary) then) =
      _$OrderItemSummaryCopyWithImpl<$Res, OrderItemSummary>;
  @useResult
  $Res call(
      {String id,
      String itemId,
      int quantity,
      int unitPrice,
      int totalPrice,
      String currency,
      String? variantSku,
      String? variantName,
      String? passengerData,
      DateTime createdAt,
      String? itemName,
      String? itemType});
}

/// @nodoc
class _$OrderItemSummaryCopyWithImpl<$Res, $Val extends OrderItemSummary>
    implements $OrderItemSummaryCopyWith<$Res> {
  _$OrderItemSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? itemId = null,
    Object? quantity = null,
    Object? unitPrice = null,
    Object? totalPrice = null,
    Object? currency = null,
    Object? variantSku = freezed,
    Object? variantName = freezed,
    Object? passengerData = freezed,
    Object? createdAt = null,
    Object? itemName = freezed,
    Object? itemType = freezed,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      itemId: null == itemId
          ? _value.itemId
          : itemId // ignore: cast_nullable_to_non_nullable
              as String,
      quantity: null == quantity
          ? _value.quantity
          : quantity // ignore: cast_nullable_to_non_nullable
              as int,
      unitPrice: null == unitPrice
          ? _value.unitPrice
          : unitPrice // ignore: cast_nullable_to_non_nullable
              as int,
      totalPrice: null == totalPrice
          ? _value.totalPrice
          : totalPrice // ignore: cast_nullable_to_non_nullable
              as int,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      variantSku: freezed == variantSku
          ? _value.variantSku
          : variantSku // ignore: cast_nullable_to_non_nullable
              as String?,
      variantName: freezed == variantName
          ? _value.variantName
          : variantName // ignore: cast_nullable_to_non_nullable
              as String?,
      passengerData: freezed == passengerData
          ? _value.passengerData
          : passengerData // ignore: cast_nullable_to_non_nullable
              as String?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      itemName: freezed == itemName
          ? _value.itemName
          : itemName // ignore: cast_nullable_to_non_nullable
              as String?,
      itemType: freezed == itemType
          ? _value.itemType
          : itemType // ignore: cast_nullable_to_non_nullable
              as String?,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$OrderItemSummaryImplCopyWith<$Res>
    implements $OrderItemSummaryCopyWith<$Res> {
  factory _$$OrderItemSummaryImplCopyWith(_$OrderItemSummaryImpl value,
          $Res Function(_$OrderItemSummaryImpl) then) =
      __$$OrderItemSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String itemId,
      int quantity,
      int unitPrice,
      int totalPrice,
      String currency,
      String? variantSku,
      String? variantName,
      String? passengerData,
      DateTime createdAt,
      String? itemName,
      String? itemType});
}

/// @nodoc
class __$$OrderItemSummaryImplCopyWithImpl<$Res>
    extends _$OrderItemSummaryCopyWithImpl<$Res, _$OrderItemSummaryImpl>
    implements _$$OrderItemSummaryImplCopyWith<$Res> {
  __$$OrderItemSummaryImplCopyWithImpl(_$OrderItemSummaryImpl _value,
      $Res Function(_$OrderItemSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? itemId = null,
    Object? quantity = null,
    Object? unitPrice = null,
    Object? totalPrice = null,
    Object? currency = null,
    Object? variantSku = freezed,
    Object? variantName = freezed,
    Object? passengerData = freezed,
    Object? createdAt = null,
    Object? itemName = freezed,
    Object? itemType = freezed,
  }) {
    return _then(_$OrderItemSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      itemId: null == itemId
          ? _value.itemId
          : itemId // ignore: cast_nullable_to_non_nullable
              as String,
      quantity: null == quantity
          ? _value.quantity
          : quantity // ignore: cast_nullable_to_non_nullable
              as int,
      unitPrice: null == unitPrice
          ? _value.unitPrice
          : unitPrice // ignore: cast_nullable_to_non_nullable
              as int,
      totalPrice: null == totalPrice
          ? _value.totalPrice
          : totalPrice // ignore: cast_nullable_to_non_nullable
              as int,
      currency: null == currency
          ? _value.currency
          : currency // ignore: cast_nullable_to_non_nullable
              as String,
      variantSku: freezed == variantSku
          ? _value.variantSku
          : variantSku // ignore: cast_nullable_to_non_nullable
              as String?,
      variantName: freezed == variantName
          ? _value.variantName
          : variantName // ignore: cast_nullable_to_non_nullable
              as String?,
      passengerData: freezed == passengerData
          ? _value.passengerData
          : passengerData // ignore: cast_nullable_to_non_nullable
              as String?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      itemName: freezed == itemName
          ? _value.itemName
          : itemName // ignore: cast_nullable_to_non_nullable
              as String?,
      itemType: freezed == itemType
          ? _value.itemType
          : itemType // ignore: cast_nullable_to_non_nullable
              as String?,
    ));
  }
}

/// @nodoc

class _$OrderItemSummaryImpl implements _OrderItemSummary {
  const _$OrderItemSummaryImpl(
      {required this.id,
      required this.itemId,
      required this.quantity,
      required this.unitPrice,
      required this.totalPrice,
      required this.currency,
      this.variantSku,
      this.variantName,
      this.passengerData,
      required this.createdAt,
      this.itemName,
      this.itemType});

  @override
  final String id;
  @override
  final String itemId;
  @override
  final int quantity;
  @override
  final int unitPrice;
  @override
  final int totalPrice;
  @override
  final String currency;
  @override
  final String? variantSku;
  @override
  final String? variantName;
  @override
  final String? passengerData;
  @override
  final DateTime createdAt;
  @override
  final String? itemName;
  @override
  final String? itemType;

  @override
  String toString() {
    return 'OrderItemSummary(id: $id, itemId: $itemId, quantity: $quantity, unitPrice: $unitPrice, totalPrice: $totalPrice, currency: $currency, variantSku: $variantSku, variantName: $variantName, passengerData: $passengerData, createdAt: $createdAt, itemName: $itemName, itemType: $itemType)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$OrderItemSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.itemId, itemId) || other.itemId == itemId) &&
            (identical(other.quantity, quantity) ||
                other.quantity == quantity) &&
            (identical(other.unitPrice, unitPrice) ||
                other.unitPrice == unitPrice) &&
            (identical(other.totalPrice, totalPrice) ||
                other.totalPrice == totalPrice) &&
            (identical(other.currency, currency) ||
                other.currency == currency) &&
            (identical(other.variantSku, variantSku) ||
                other.variantSku == variantSku) &&
            (identical(other.variantName, variantName) ||
                other.variantName == variantName) &&
            (identical(other.passengerData, passengerData) ||
                other.passengerData == passengerData) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.itemName, itemName) ||
                other.itemName == itemName) &&
            (identical(other.itemType, itemType) ||
                other.itemType == itemType));
  }

  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      itemId,
      quantity,
      unitPrice,
      totalPrice,
      currency,
      variantSku,
      variantName,
      passengerData,
      createdAt,
      itemName,
      itemType);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$OrderItemSummaryImplCopyWith<_$OrderItemSummaryImpl> get copyWith =>
      __$$OrderItemSummaryImplCopyWithImpl<_$OrderItemSummaryImpl>(
          this, _$identity);
}

abstract class _OrderItemSummary implements OrderItemSummary {
  const factory _OrderItemSummary(
      {required final String id,
      required final String itemId,
      required final int quantity,
      required final int unitPrice,
      required final int totalPrice,
      required final String currency,
      final String? variantSku,
      final String? variantName,
      final String? passengerData,
      required final DateTime createdAt,
      final String? itemName,
      final String? itemType}) = _$OrderItemSummaryImpl;

  @override
  String get id;
  @override
  String get itemId;
  @override
  int get quantity;
  @override
  int get unitPrice;
  @override
  int get totalPrice;
  @override
  String get currency;
  @override
  String? get variantSku;
  @override
  String? get variantName;
  @override
  String? get passengerData;
  @override
  DateTime get createdAt;
  @override
  String? get itemName;
  @override
  String? get itemType;
  @override
  @JsonKey(ignore: true)
  _$$OrderItemSummaryImplCopyWith<_$OrderItemSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$OrderEventSummary {
  String get id => throw _privateConstructorUsedError;
  String get orderId => throw _privateConstructorUsedError;
  String get businessId => throw _privateConstructorUsedError;
  String? get fromStatus => throw _privateConstructorUsedError;
  String get toStatus => throw _privateConstructorUsedError;
  String get actorId => throw _privateConstructorUsedError;
  String get actorRole => throw _privateConstructorUsedError;
  String? get note => throw _privateConstructorUsedError;
  String? get metadata => throw _privateConstructorUsedError;
  DateTime get deviceTimestamp => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $OrderEventSummaryCopyWith<OrderEventSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $OrderEventSummaryCopyWith<$Res> {
  factory $OrderEventSummaryCopyWith(
          OrderEventSummary value, $Res Function(OrderEventSummary) then) =
      _$OrderEventSummaryCopyWithImpl<$Res, OrderEventSummary>;
  @useResult
  $Res call(
      {String id,
      String orderId,
      String businessId,
      String? fromStatus,
      String toStatus,
      String actorId,
      String actorRole,
      String? note,
      String? metadata,
      DateTime deviceTimestamp,
      DateTime createdAt});
}

/// @nodoc
class _$OrderEventSummaryCopyWithImpl<$Res, $Val extends OrderEventSummary>
    implements $OrderEventSummaryCopyWith<$Res> {
  _$OrderEventSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? orderId = null,
    Object? businessId = null,
    Object? fromStatus = freezed,
    Object? toStatus = null,
    Object? actorId = null,
    Object? actorRole = null,
    Object? note = freezed,
    Object? metadata = freezed,
    Object? deviceTimestamp = null,
    Object? createdAt = null,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      orderId: null == orderId
          ? _value.orderId
          : orderId // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      fromStatus: freezed == fromStatus
          ? _value.fromStatus
          : fromStatus // ignore: cast_nullable_to_non_nullable
              as String?,
      toStatus: null == toStatus
          ? _value.toStatus
          : toStatus // ignore: cast_nullable_to_non_nullable
              as String,
      actorId: null == actorId
          ? _value.actorId
          : actorId // ignore: cast_nullable_to_non_nullable
              as String,
      actorRole: null == actorRole
          ? _value.actorRole
          : actorRole // ignore: cast_nullable_to_non_nullable
              as String,
      note: freezed == note
          ? _value.note
          : note // ignore: cast_nullable_to_non_nullable
              as String?,
      metadata: freezed == metadata
          ? _value.metadata
          : metadata // ignore: cast_nullable_to_non_nullable
              as String?,
      deviceTimestamp: null == deviceTimestamp
          ? _value.deviceTimestamp
          : deviceTimestamp // ignore: cast_nullable_to_non_nullable
              as DateTime,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$OrderEventSummaryImplCopyWith<$Res>
    implements $OrderEventSummaryCopyWith<$Res> {
  factory _$$OrderEventSummaryImplCopyWith(_$OrderEventSummaryImpl value,
          $Res Function(_$OrderEventSummaryImpl) then) =
      __$$OrderEventSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String orderId,
      String businessId,
      String? fromStatus,
      String toStatus,
      String actorId,
      String actorRole,
      String? note,
      String? metadata,
      DateTime deviceTimestamp,
      DateTime createdAt});
}

/// @nodoc
class __$$OrderEventSummaryImplCopyWithImpl<$Res>
    extends _$OrderEventSummaryCopyWithImpl<$Res, _$OrderEventSummaryImpl>
    implements _$$OrderEventSummaryImplCopyWith<$Res> {
  __$$OrderEventSummaryImplCopyWithImpl(_$OrderEventSummaryImpl _value,
      $Res Function(_$OrderEventSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? orderId = null,
    Object? businessId = null,
    Object? fromStatus = freezed,
    Object? toStatus = null,
    Object? actorId = null,
    Object? actorRole = null,
    Object? note = freezed,
    Object? metadata = freezed,
    Object? deviceTimestamp = null,
    Object? createdAt = null,
  }) {
    return _then(_$OrderEventSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      orderId: null == orderId
          ? _value.orderId
          : orderId // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      fromStatus: freezed == fromStatus
          ? _value.fromStatus
          : fromStatus // ignore: cast_nullable_to_non_nullable
              as String?,
      toStatus: null == toStatus
          ? _value.toStatus
          : toStatus // ignore: cast_nullable_to_non_nullable
              as String,
      actorId: null == actorId
          ? _value.actorId
          : actorId // ignore: cast_nullable_to_non_nullable
              as String,
      actorRole: null == actorRole
          ? _value.actorRole
          : actorRole // ignore: cast_nullable_to_non_nullable
              as String,
      note: freezed == note
          ? _value.note
          : note // ignore: cast_nullable_to_non_nullable
              as String?,
      metadata: freezed == metadata
          ? _value.metadata
          : metadata // ignore: cast_nullable_to_non_nullable
              as String?,
      deviceTimestamp: null == deviceTimestamp
          ? _value.deviceTimestamp
          : deviceTimestamp // ignore: cast_nullable_to_non_nullable
              as DateTime,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ));
  }
}

/// @nodoc

class _$OrderEventSummaryImpl implements _OrderEventSummary {
  const _$OrderEventSummaryImpl(
      {required this.id,
      required this.orderId,
      required this.businessId,
      this.fromStatus,
      required this.toStatus,
      required this.actorId,
      required this.actorRole,
      this.note,
      this.metadata,
      required this.deviceTimestamp,
      required this.createdAt});

  @override
  final String id;
  @override
  final String orderId;
  @override
  final String businessId;
  @override
  final String? fromStatus;
  @override
  final String toStatus;
  @override
  final String actorId;
  @override
  final String actorRole;
  @override
  final String? note;
  @override
  final String? metadata;
  @override
  final DateTime deviceTimestamp;
  @override
  final DateTime createdAt;

  @override
  String toString() {
    return 'OrderEventSummary(id: $id, orderId: $orderId, businessId: $businessId, fromStatus: $fromStatus, toStatus: $toStatus, actorId: $actorId, actorRole: $actorRole, note: $note, metadata: $metadata, deviceTimestamp: $deviceTimestamp, createdAt: $createdAt)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$OrderEventSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.orderId, orderId) || other.orderId == orderId) &&
            (identical(other.businessId, businessId) ||
                other.businessId == businessId) &&
            (identical(other.fromStatus, fromStatus) ||
                other.fromStatus == fromStatus) &&
            (identical(other.toStatus, toStatus) ||
                other.toStatus == toStatus) &&
            (identical(other.actorId, actorId) || other.actorId == actorId) &&
            (identical(other.actorRole, actorRole) ||
                other.actorRole == actorRole) &&
            (identical(other.note, note) || other.note == note) &&
            (identical(other.metadata, metadata) ||
                other.metadata == metadata) &&
            (identical(other.deviceTimestamp, deviceTimestamp) ||
                other.deviceTimestamp == deviceTimestamp) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt));
  }

  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      orderId,
      businessId,
      fromStatus,
      toStatus,
      actorId,
      actorRole,
      note,
      metadata,
      deviceTimestamp,
      createdAt);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$OrderEventSummaryImplCopyWith<_$OrderEventSummaryImpl> get copyWith =>
      __$$OrderEventSummaryImplCopyWithImpl<_$OrderEventSummaryImpl>(
          this, _$identity);
}

abstract class _OrderEventSummary implements OrderEventSummary {
  const factory _OrderEventSummary(
      {required final String id,
      required final String orderId,
      required final String businessId,
      final String? fromStatus,
      required final String toStatus,
      required final String actorId,
      required final String actorRole,
      final String? note,
      final String? metadata,
      required final DateTime deviceTimestamp,
      required final DateTime createdAt}) = _$OrderEventSummaryImpl;

  @override
  String get id;
  @override
  String get orderId;
  @override
  String get businessId;
  @override
  String? get fromStatus;
  @override
  String get toStatus;
  @override
  String get actorId;
  @override
  String get actorRole;
  @override
  String? get note;
  @override
  String? get metadata;
  @override
  DateTime get deviceTimestamp;
  @override
  DateTime get createdAt;
  @override
  @JsonKey(ignore: true)
  _$$OrderEventSummaryImplCopyWith<_$OrderEventSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}
