// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'chat_provider.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
    'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#adding-getters-and-methods-to-our-models');

/// @nodoc
mixin _$ChatThreadSummary {
  String get id => throw _privateConstructorUsedError;
  String get businessId => throw _privateConstructorUsedError;
  String? get orderId => throw _privateConstructorUsedError;
  String? get title => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;
  List<ChatParticipantSummary> get participants =>
      throw _privateConstructorUsedError;
  ChatMessageSummary? get lastMessage => throw _privateConstructorUsedError;
  int? get unreadCount => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $ChatThreadSummaryCopyWith<ChatThreadSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $ChatThreadSummaryCopyWith<$Res> {
  factory $ChatThreadSummaryCopyWith(
          ChatThreadSummary value, $Res Function(ChatThreadSummary) then) =
      _$ChatThreadSummaryCopyWithImpl<$Res, ChatThreadSummary>;
  @useResult
  $Res call(
      {String id,
      String businessId,
      String? orderId,
      String? title,
      DateTime createdAt,
      DateTime updatedAt,
      List<ChatParticipantSummary> participants,
      ChatMessageSummary? lastMessage,
      int? unreadCount});

  $ChatMessageSummaryCopyWith<$Res>? get lastMessage;
}

/// @nodoc
class _$ChatThreadSummaryCopyWithImpl<$Res, $Val extends ChatThreadSummary>
    implements $ChatThreadSummaryCopyWith<$Res> {
  _$ChatThreadSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? orderId = freezed,
    Object? title = freezed,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? participants = null,
    Object? lastMessage = freezed,
    Object? unreadCount = freezed,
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
      orderId: freezed == orderId
          ? _value.orderId
          : orderId // ignore: cast_nullable_to_non_nullable
              as String?,
      title: freezed == title
          ? _value.title
          : title // ignore: cast_nullable_to_non_nullable
              as String?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      participants: null == participants
          ? _value.participants
          : participants // ignore: cast_nullable_to_non_nullable
              as List<ChatParticipantSummary>,
      lastMessage: freezed == lastMessage
          ? _value.lastMessage
          : lastMessage // ignore: cast_nullable_to_non_nullable
              as ChatMessageSummary?,
      unreadCount: freezed == unreadCount
          ? _value.unreadCount
          : unreadCount // ignore: cast_nullable_to_non_nullable
              as int?,
    ) as $Val);
  }

  @override
  @pragma('vm:prefer-inline')
  $ChatMessageSummaryCopyWith<$Res>? get lastMessage {
    if (_value.lastMessage == null) {
      return null;
    }

    return $ChatMessageSummaryCopyWith<$Res>(_value.lastMessage!, (value) {
      return _then(_value.copyWith(lastMessage: value) as $Val);
    });
  }
}

/// @nodoc
abstract class _$$ChatThreadSummaryImplCopyWith<$Res>
    implements $ChatThreadSummaryCopyWith<$Res> {
  factory _$$ChatThreadSummaryImplCopyWith(_$ChatThreadSummaryImpl value,
          $Res Function(_$ChatThreadSummaryImpl) then) =
      __$$ChatThreadSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String businessId,
      String? orderId,
      String? title,
      DateTime createdAt,
      DateTime updatedAt,
      List<ChatParticipantSummary> participants,
      ChatMessageSummary? lastMessage,
      int? unreadCount});

  @override
  $ChatMessageSummaryCopyWith<$Res>? get lastMessage;
}

/// @nodoc
class __$$ChatThreadSummaryImplCopyWithImpl<$Res>
    extends _$ChatThreadSummaryCopyWithImpl<$Res, _$ChatThreadSummaryImpl>
    implements _$$ChatThreadSummaryImplCopyWith<$Res> {
  __$$ChatThreadSummaryImplCopyWithImpl(_$ChatThreadSummaryImpl _value,
      $Res Function(_$ChatThreadSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? orderId = freezed,
    Object? title = freezed,
    Object? createdAt = null,
    Object? updatedAt = null,
    Object? participants = null,
    Object? lastMessage = freezed,
    Object? unreadCount = freezed,
  }) {
    return _then(_$ChatThreadSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      orderId: freezed == orderId
          ? _value.orderId
          : orderId // ignore: cast_nullable_to_non_nullable
              as String?,
      title: freezed == title
          ? _value.title
          : title // ignore: cast_nullable_to_non_nullable
              as String?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      participants: null == participants
          ? _value._participants
          : participants // ignore: cast_nullable_to_non_nullable
              as List<ChatParticipantSummary>,
      lastMessage: freezed == lastMessage
          ? _value.lastMessage
          : lastMessage // ignore: cast_nullable_to_non_nullable
              as ChatMessageSummary?,
      unreadCount: freezed == unreadCount
          ? _value.unreadCount
          : unreadCount // ignore: cast_nullable_to_non_nullable
              as int?,
    ));
  }
}

/// @nodoc

class _$ChatThreadSummaryImpl implements _ChatThreadSummary {
  const _$ChatThreadSummaryImpl(
      {required this.id,
      required this.businessId,
      this.orderId,
      this.title,
      required this.createdAt,
      required this.updatedAt,
      required final List<ChatParticipantSummary> participants,
      this.lastMessage,
      this.unreadCount})
      : _participants = participants;

  @override
  final String id;
  @override
  final String businessId;
  @override
  final String? orderId;
  @override
  final String? title;
  @override
  final DateTime createdAt;
  @override
  final DateTime updatedAt;
  final List<ChatParticipantSummary> _participants;
  @override
  List<ChatParticipantSummary> get participants {
    if (_participants is EqualUnmodifiableListView) return _participants;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_participants);
  }

  @override
  final ChatMessageSummary? lastMessage;
  @override
  final int? unreadCount;

  @override
  String toString() {
    return 'ChatThreadSummary(id: $id, businessId: $businessId, orderId: $orderId, title: $title, createdAt: $createdAt, updatedAt: $updatedAt, participants: $participants, lastMessage: $lastMessage, unreadCount: $unreadCount)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$ChatThreadSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.businessId, businessId) ||
                other.businessId == businessId) &&
            (identical(other.orderId, orderId) || other.orderId == orderId) &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt) &&
            const DeepCollectionEquality()
                .equals(other._participants, _participants) &&
            (identical(other.lastMessage, lastMessage) ||
                other.lastMessage == lastMessage) &&
            (identical(other.unreadCount, unreadCount) ||
                other.unreadCount == unreadCount));
  }

  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      businessId,
      orderId,
      title,
      createdAt,
      updatedAt,
      const DeepCollectionEquality().hash(_participants),
      lastMessage,
      unreadCount);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$ChatThreadSummaryImplCopyWith<_$ChatThreadSummaryImpl> get copyWith =>
      __$$ChatThreadSummaryImplCopyWithImpl<_$ChatThreadSummaryImpl>(
          this, _$identity);
}

abstract class _ChatThreadSummary implements ChatThreadSummary {
  const factory _ChatThreadSummary(
      {required final String id,
      required final String businessId,
      final String? orderId,
      final String? title,
      required final DateTime createdAt,
      required final DateTime updatedAt,
      required final List<ChatParticipantSummary> participants,
      final ChatMessageSummary? lastMessage,
      final int? unreadCount}) = _$ChatThreadSummaryImpl;

  @override
  String get id;
  @override
  String get businessId;
  @override
  String? get orderId;
  @override
  String? get title;
  @override
  DateTime get createdAt;
  @override
  DateTime get updatedAt;
  @override
  List<ChatParticipantSummary> get participants;
  @override
  ChatMessageSummary? get lastMessage;
  @override
  int? get unreadCount;
  @override
  @JsonKey(ignore: true)
  _$$ChatThreadSummaryImplCopyWith<_$ChatThreadSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$ChatParticipantSummary {
  String get id => throw _privateConstructorUsedError;
  String get threadId => throw _privateConstructorUsedError;
  String get userId => throw _privateConstructorUsedError;
  String get role =>
      throw _privateConstructorUsedError; // BUSINESS, AGENT, CUSTOMER
  DateTime get joinedAt => throw _privateConstructorUsedError;
  DateTime? get lastReadAt => throw _privateConstructorUsedError;
  String? get userName => throw _privateConstructorUsedError;
  String? get userAvatarUrl => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $ChatParticipantSummaryCopyWith<ChatParticipantSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $ChatParticipantSummaryCopyWith<$Res> {
  factory $ChatParticipantSummaryCopyWith(ChatParticipantSummary value,
          $Res Function(ChatParticipantSummary) then) =
      _$ChatParticipantSummaryCopyWithImpl<$Res, ChatParticipantSummary>;
  @useResult
  $Res call(
      {String id,
      String threadId,
      String userId,
      String role,
      DateTime joinedAt,
      DateTime? lastReadAt,
      String? userName,
      String? userAvatarUrl});
}

/// @nodoc
class _$ChatParticipantSummaryCopyWithImpl<$Res,
        $Val extends ChatParticipantSummary>
    implements $ChatParticipantSummaryCopyWith<$Res> {
  _$ChatParticipantSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? threadId = null,
    Object? userId = null,
    Object? role = null,
    Object? joinedAt = null,
    Object? lastReadAt = freezed,
    Object? userName = freezed,
    Object? userAvatarUrl = freezed,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      threadId: null == threadId
          ? _value.threadId
          : threadId // ignore: cast_nullable_to_non_nullable
              as String,
      userId: null == userId
          ? _value.userId
          : userId // ignore: cast_nullable_to_non_nullable
              as String,
      role: null == role
          ? _value.role
          : role // ignore: cast_nullable_to_non_nullable
              as String,
      joinedAt: null == joinedAt
          ? _value.joinedAt
          : joinedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      lastReadAt: freezed == lastReadAt
          ? _value.lastReadAt
          : lastReadAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      userName: freezed == userName
          ? _value.userName
          : userName // ignore: cast_nullable_to_non_nullable
              as String?,
      userAvatarUrl: freezed == userAvatarUrl
          ? _value.userAvatarUrl
          : userAvatarUrl // ignore: cast_nullable_to_non_nullable
              as String?,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$ChatParticipantSummaryImplCopyWith<$Res>
    implements $ChatParticipantSummaryCopyWith<$Res> {
  factory _$$ChatParticipantSummaryImplCopyWith(
          _$ChatParticipantSummaryImpl value,
          $Res Function(_$ChatParticipantSummaryImpl) then) =
      __$$ChatParticipantSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String threadId,
      String userId,
      String role,
      DateTime joinedAt,
      DateTime? lastReadAt,
      String? userName,
      String? userAvatarUrl});
}

/// @nodoc
class __$$ChatParticipantSummaryImplCopyWithImpl<$Res>
    extends _$ChatParticipantSummaryCopyWithImpl<$Res,
        _$ChatParticipantSummaryImpl>
    implements _$$ChatParticipantSummaryImplCopyWith<$Res> {
  __$$ChatParticipantSummaryImplCopyWithImpl(
      _$ChatParticipantSummaryImpl _value,
      $Res Function(_$ChatParticipantSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? threadId = null,
    Object? userId = null,
    Object? role = null,
    Object? joinedAt = null,
    Object? lastReadAt = freezed,
    Object? userName = freezed,
    Object? userAvatarUrl = freezed,
  }) {
    return _then(_$ChatParticipantSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      threadId: null == threadId
          ? _value.threadId
          : threadId // ignore: cast_nullable_to_non_nullable
              as String,
      userId: null == userId
          ? _value.userId
          : userId // ignore: cast_nullable_to_non_nullable
              as String,
      role: null == role
          ? _value.role
          : role // ignore: cast_nullable_to_non_nullable
              as String,
      joinedAt: null == joinedAt
          ? _value.joinedAt
          : joinedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      lastReadAt: freezed == lastReadAt
          ? _value.lastReadAt
          : lastReadAt // ignore: cast_nullable_to_non_nullable
              as DateTime?,
      userName: freezed == userName
          ? _value.userName
          : userName // ignore: cast_nullable_to_non_nullable
              as String?,
      userAvatarUrl: freezed == userAvatarUrl
          ? _value.userAvatarUrl
          : userAvatarUrl // ignore: cast_nullable_to_non_nullable
              as String?,
    ));
  }
}

/// @nodoc

class _$ChatParticipantSummaryImpl implements _ChatParticipantSummary {
  const _$ChatParticipantSummaryImpl(
      {required this.id,
      required this.threadId,
      required this.userId,
      required this.role,
      required this.joinedAt,
      this.lastReadAt,
      this.userName,
      this.userAvatarUrl});

  @override
  final String id;
  @override
  final String threadId;
  @override
  final String userId;
  @override
  final String role;
// BUSINESS, AGENT, CUSTOMER
  @override
  final DateTime joinedAt;
  @override
  final DateTime? lastReadAt;
  @override
  final String? userName;
  @override
  final String? userAvatarUrl;

  @override
  String toString() {
    return 'ChatParticipantSummary(id: $id, threadId: $threadId, userId: $userId, role: $role, joinedAt: $joinedAt, lastReadAt: $lastReadAt, userName: $userName, userAvatarUrl: $userAvatarUrl)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$ChatParticipantSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.threadId, threadId) ||
                other.threadId == threadId) &&
            (identical(other.userId, userId) || other.userId == userId) &&
            (identical(other.role, role) || other.role == role) &&
            (identical(other.joinedAt, joinedAt) ||
                other.joinedAt == joinedAt) &&
            (identical(other.lastReadAt, lastReadAt) ||
                other.lastReadAt == lastReadAt) &&
            (identical(other.userName, userName) ||
                other.userName == userName) &&
            (identical(other.userAvatarUrl, userAvatarUrl) ||
                other.userAvatarUrl == userAvatarUrl));
  }

  @override
  int get hashCode => Object.hash(runtimeType, id, threadId, userId, role,
      joinedAt, lastReadAt, userName, userAvatarUrl);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$ChatParticipantSummaryImplCopyWith<_$ChatParticipantSummaryImpl>
      get copyWith => __$$ChatParticipantSummaryImplCopyWithImpl<
          _$ChatParticipantSummaryImpl>(this, _$identity);
}

abstract class _ChatParticipantSummary implements ChatParticipantSummary {
  const factory _ChatParticipantSummary(
      {required final String id,
      required final String threadId,
      required final String userId,
      required final String role,
      required final DateTime joinedAt,
      final DateTime? lastReadAt,
      final String? userName,
      final String? userAvatarUrl}) = _$ChatParticipantSummaryImpl;

  @override
  String get id;
  @override
  String get threadId;
  @override
  String get userId;
  @override
  String get role;
  @override // BUSINESS, AGENT, CUSTOMER
  DateTime get joinedAt;
  @override
  DateTime? get lastReadAt;
  @override
  String? get userName;
  @override
  String? get userAvatarUrl;
  @override
  @JsonKey(ignore: true)
  _$$ChatParticipantSummaryImplCopyWith<_$ChatParticipantSummaryImpl>
      get copyWith => throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$ChatMessageSummary {
  String get id => throw _privateConstructorUsedError;
  String get threadId => throw _privateConstructorUsedError;
  String get senderId => throw _privateConstructorUsedError;
  String get content => throw _privateConstructorUsedError;
  String? get mediaUrl => throw _privateConstructorUsedError;
  String? get mediaType => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  String? get senderName => throw _privateConstructorUsedError;
  String? get senderRole => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $ChatMessageSummaryCopyWith<ChatMessageSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $ChatMessageSummaryCopyWith<$Res> {
  factory $ChatMessageSummaryCopyWith(
          ChatMessageSummary value, $Res Function(ChatMessageSummary) then) =
      _$ChatMessageSummaryCopyWithImpl<$Res, ChatMessageSummary>;
  @useResult
  $Res call(
      {String id,
      String threadId,
      String senderId,
      String content,
      String? mediaUrl,
      String? mediaType,
      DateTime createdAt,
      String? senderName,
      String? senderRole});
}

/// @nodoc
class _$ChatMessageSummaryCopyWithImpl<$Res, $Val extends ChatMessageSummary>
    implements $ChatMessageSummaryCopyWith<$Res> {
  _$ChatMessageSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? threadId = null,
    Object? senderId = null,
    Object? content = null,
    Object? mediaUrl = freezed,
    Object? mediaType = freezed,
    Object? createdAt = null,
    Object? senderName = freezed,
    Object? senderRole = freezed,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      threadId: null == threadId
          ? _value.threadId
          : threadId // ignore: cast_nullable_to_non_nullable
              as String,
      senderId: null == senderId
          ? _value.senderId
          : senderId // ignore: cast_nullable_to_non_nullable
              as String,
      content: null == content
          ? _value.content
          : content // ignore: cast_nullable_to_non_nullable
              as String,
      mediaUrl: freezed == mediaUrl
          ? _value.mediaUrl
          : mediaUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      mediaType: freezed == mediaType
          ? _value.mediaType
          : mediaType // ignore: cast_nullable_to_non_nullable
              as String?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      senderName: freezed == senderName
          ? _value.senderName
          : senderName // ignore: cast_nullable_to_non_nullable
              as String?,
      senderRole: freezed == senderRole
          ? _value.senderRole
          : senderRole // ignore: cast_nullable_to_non_nullable
              as String?,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$ChatMessageSummaryImplCopyWith<$Res>
    implements $ChatMessageSummaryCopyWith<$Res> {
  factory _$$ChatMessageSummaryImplCopyWith(_$ChatMessageSummaryImpl value,
          $Res Function(_$ChatMessageSummaryImpl) then) =
      __$$ChatMessageSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String threadId,
      String senderId,
      String content,
      String? mediaUrl,
      String? mediaType,
      DateTime createdAt,
      String? senderName,
      String? senderRole});
}

/// @nodoc
class __$$ChatMessageSummaryImplCopyWithImpl<$Res>
    extends _$ChatMessageSummaryCopyWithImpl<$Res, _$ChatMessageSummaryImpl>
    implements _$$ChatMessageSummaryImplCopyWith<$Res> {
  __$$ChatMessageSummaryImplCopyWithImpl(_$ChatMessageSummaryImpl _value,
      $Res Function(_$ChatMessageSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? threadId = null,
    Object? senderId = null,
    Object? content = null,
    Object? mediaUrl = freezed,
    Object? mediaType = freezed,
    Object? createdAt = null,
    Object? senderName = freezed,
    Object? senderRole = freezed,
  }) {
    return _then(_$ChatMessageSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      threadId: null == threadId
          ? _value.threadId
          : threadId // ignore: cast_nullable_to_non_nullable
              as String,
      senderId: null == senderId
          ? _value.senderId
          : senderId // ignore: cast_nullable_to_non_nullable
              as String,
      content: null == content
          ? _value.content
          : content // ignore: cast_nullable_to_non_nullable
              as String,
      mediaUrl: freezed == mediaUrl
          ? _value.mediaUrl
          : mediaUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      mediaType: freezed == mediaType
          ? _value.mediaType
          : mediaType // ignore: cast_nullable_to_non_nullable
              as String?,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      senderName: freezed == senderName
          ? _value.senderName
          : senderName // ignore: cast_nullable_to_non_nullable
              as String?,
      senderRole: freezed == senderRole
          ? _value.senderRole
          : senderRole // ignore: cast_nullable_to_non_nullable
              as String?,
    ));
  }
}

/// @nodoc

class _$ChatMessageSummaryImpl implements _ChatMessageSummary {
  const _$ChatMessageSummaryImpl(
      {required this.id,
      required this.threadId,
      required this.senderId,
      required this.content,
      this.mediaUrl,
      this.mediaType,
      required this.createdAt,
      this.senderName,
      this.senderRole});

  @override
  final String id;
  @override
  final String threadId;
  @override
  final String senderId;
  @override
  final String content;
  @override
  final String? mediaUrl;
  @override
  final String? mediaType;
  @override
  final DateTime createdAt;
  @override
  final String? senderName;
  @override
  final String? senderRole;

  @override
  String toString() {
    return 'ChatMessageSummary(id: $id, threadId: $threadId, senderId: $senderId, content: $content, mediaUrl: $mediaUrl, mediaType: $mediaType, createdAt: $createdAt, senderName: $senderName, senderRole: $senderRole)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$ChatMessageSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.threadId, threadId) ||
                other.threadId == threadId) &&
            (identical(other.senderId, senderId) ||
                other.senderId == senderId) &&
            (identical(other.content, content) || other.content == content) &&
            (identical(other.mediaUrl, mediaUrl) ||
                other.mediaUrl == mediaUrl) &&
            (identical(other.mediaType, mediaType) ||
                other.mediaType == mediaType) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.senderName, senderName) ||
                other.senderName == senderName) &&
            (identical(other.senderRole, senderRole) ||
                other.senderRole == senderRole));
  }

  @override
  int get hashCode => Object.hash(runtimeType, id, threadId, senderId, content,
      mediaUrl, mediaType, createdAt, senderName, senderRole);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$ChatMessageSummaryImplCopyWith<_$ChatMessageSummaryImpl> get copyWith =>
      __$$ChatMessageSummaryImplCopyWithImpl<_$ChatMessageSummaryImpl>(
          this, _$identity);
}

abstract class _ChatMessageSummary implements ChatMessageSummary {
  const factory _ChatMessageSummary(
      {required final String id,
      required final String threadId,
      required final String senderId,
      required final String content,
      final String? mediaUrl,
      final String? mediaType,
      required final DateTime createdAt,
      final String? senderName,
      final String? senderRole}) = _$ChatMessageSummaryImpl;

  @override
  String get id;
  @override
  String get threadId;
  @override
  String get senderId;
  @override
  String get content;
  @override
  String? get mediaUrl;
  @override
  String? get mediaType;
  @override
  DateTime get createdAt;
  @override
  String? get senderName;
  @override
  String? get senderRole;
  @override
  @JsonKey(ignore: true)
  _$$ChatMessageSummaryImplCopyWith<_$ChatMessageSummaryImpl> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
mixin _$BroadcastMessageSummary {
  String get id => throw _privateConstructorUsedError;
  String get businessId => throw _privateConstructorUsedError;
  String get senderId => throw _privateConstructorUsedError;
  String get title => throw _privateConstructorUsedError;
  String get content => throw _privateConstructorUsedError;
  String? get mediaUrl => throw _privateConstructorUsedError;
  DateTime get sentAt => throw _privateConstructorUsedError;
  String? get senderName => throw _privateConstructorUsedError;

  @JsonKey(ignore: true)
  $BroadcastMessageSummaryCopyWith<BroadcastMessageSummary> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $BroadcastMessageSummaryCopyWith<$Res> {
  factory $BroadcastMessageSummaryCopyWith(BroadcastMessageSummary value,
          $Res Function(BroadcastMessageSummary) then) =
      _$BroadcastMessageSummaryCopyWithImpl<$Res, BroadcastMessageSummary>;
  @useResult
  $Res call(
      {String id,
      String businessId,
      String senderId,
      String title,
      String content,
      String? mediaUrl,
      DateTime sentAt,
      String? senderName});
}

/// @nodoc
class _$BroadcastMessageSummaryCopyWithImpl<$Res,
        $Val extends BroadcastMessageSummary>
    implements $BroadcastMessageSummaryCopyWith<$Res> {
  _$BroadcastMessageSummaryCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? senderId = null,
    Object? title = null,
    Object? content = null,
    Object? mediaUrl = freezed,
    Object? sentAt = null,
    Object? senderName = freezed,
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
      senderId: null == senderId
          ? _value.senderId
          : senderId // ignore: cast_nullable_to_non_nullable
              as String,
      title: null == title
          ? _value.title
          : title // ignore: cast_nullable_to_non_nullable
              as String,
      content: null == content
          ? _value.content
          : content // ignore: cast_nullable_to_non_nullable
              as String,
      mediaUrl: freezed == mediaUrl
          ? _value.mediaUrl
          : mediaUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      sentAt: null == sentAt
          ? _value.sentAt
          : sentAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      senderName: freezed == senderName
          ? _value.senderName
          : senderName // ignore: cast_nullable_to_non_nullable
              as String?,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$BroadcastMessageSummaryImplCopyWith<$Res>
    implements $BroadcastMessageSummaryCopyWith<$Res> {
  factory _$$BroadcastMessageSummaryImplCopyWith(
          _$BroadcastMessageSummaryImpl value,
          $Res Function(_$BroadcastMessageSummaryImpl) then) =
      __$$BroadcastMessageSummaryImplCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String businessId,
      String senderId,
      String title,
      String content,
      String? mediaUrl,
      DateTime sentAt,
      String? senderName});
}

/// @nodoc
class __$$BroadcastMessageSummaryImplCopyWithImpl<$Res>
    extends _$BroadcastMessageSummaryCopyWithImpl<$Res,
        _$BroadcastMessageSummaryImpl>
    implements _$$BroadcastMessageSummaryImplCopyWith<$Res> {
  __$$BroadcastMessageSummaryImplCopyWithImpl(
      _$BroadcastMessageSummaryImpl _value,
      $Res Function(_$BroadcastMessageSummaryImpl) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? businessId = null,
    Object? senderId = null,
    Object? title = null,
    Object? content = null,
    Object? mediaUrl = freezed,
    Object? sentAt = null,
    Object? senderName = freezed,
  }) {
    return _then(_$BroadcastMessageSummaryImpl(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      businessId: null == businessId
          ? _value.businessId
          : businessId // ignore: cast_nullable_to_non_nullable
              as String,
      senderId: null == senderId
          ? _value.senderId
          : senderId // ignore: cast_nullable_to_non_nullable
              as String,
      title: null == title
          ? _value.title
          : title // ignore: cast_nullable_to_non_nullable
              as String,
      content: null == content
          ? _value.content
          : content // ignore: cast_nullable_to_non_nullable
              as String,
      mediaUrl: freezed == mediaUrl
          ? _value.mediaUrl
          : mediaUrl // ignore: cast_nullable_to_non_nullable
              as String?,
      sentAt: null == sentAt
          ? _value.sentAt
          : sentAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      senderName: freezed == senderName
          ? _value.senderName
          : senderName // ignore: cast_nullable_to_non_nullable
              as String?,
    ));
  }
}

/// @nodoc

class _$BroadcastMessageSummaryImpl implements _BroadcastMessageSummary {
  const _$BroadcastMessageSummaryImpl(
      {required this.id,
      required this.businessId,
      required this.senderId,
      required this.title,
      required this.content,
      this.mediaUrl,
      required this.sentAt,
      this.senderName});

  @override
  final String id;
  @override
  final String businessId;
  @override
  final String senderId;
  @override
  final String title;
  @override
  final String content;
  @override
  final String? mediaUrl;
  @override
  final DateTime sentAt;
  @override
  final String? senderName;

  @override
  String toString() {
    return 'BroadcastMessageSummary(id: $id, businessId: $businessId, senderId: $senderId, title: $title, content: $content, mediaUrl: $mediaUrl, sentAt: $sentAt, senderName: $senderName)';
  }

  @override
  bool operator ==(Object other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$BroadcastMessageSummaryImpl &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.businessId, businessId) ||
                other.businessId == businessId) &&
            (identical(other.senderId, senderId) ||
                other.senderId == senderId) &&
            (identical(other.title, title) || other.title == title) &&
            (identical(other.content, content) || other.content == content) &&
            (identical(other.mediaUrl, mediaUrl) ||
                other.mediaUrl == mediaUrl) &&
            (identical(other.sentAt, sentAt) || other.sentAt == sentAt) &&
            (identical(other.senderName, senderName) ||
                other.senderName == senderName));
  }

  @override
  int get hashCode => Object.hash(runtimeType, id, businessId, senderId, title,
      content, mediaUrl, sentAt, senderName);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$BroadcastMessageSummaryImplCopyWith<_$BroadcastMessageSummaryImpl>
      get copyWith => __$$BroadcastMessageSummaryImplCopyWithImpl<
          _$BroadcastMessageSummaryImpl>(this, _$identity);
}

abstract class _BroadcastMessageSummary implements BroadcastMessageSummary {
  const factory _BroadcastMessageSummary(
      {required final String id,
      required final String businessId,
      required final String senderId,
      required final String title,
      required final String content,
      final String? mediaUrl,
      required final DateTime sentAt,
      final String? senderName}) = _$BroadcastMessageSummaryImpl;

  @override
  String get id;
  @override
  String get businessId;
  @override
  String get senderId;
  @override
  String get title;
  @override
  String get content;
  @override
  String? get mediaUrl;
  @override
  DateTime get sentAt;
  @override
  String? get senderName;
  @override
  @JsonKey(ignore: true)
  _$$BroadcastMessageSummaryImplCopyWith<_$BroadcastMessageSummaryImpl>
      get copyWith => throw _privateConstructorUsedError;
}
