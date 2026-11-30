import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:dio/dio.dart';
import 'package:freezed_annotation/freezed_annotation.dart';
import 'package:socket_io_client/socket_io_client.dart' as IO;

part 'chat_provider.freezed.dart';

@freezed
class ChatThreadSummary with _$ChatThreadSummary {
  const factory ChatThreadSummary({
    required String id,
    required String businessId,
    String? orderId,
    String? title,
    required DateTime createdAt,
    required DateTime updatedAt,
    required List<ChatParticipantSummary> participants,
    ChatMessageSummary? lastMessage,
    int? unreadCount,
  }) = _ChatThreadSummary;
}

@freezed
class ChatParticipantSummary with _$ChatParticipantSummary {
  const factory ChatParticipantSummary({
    required String id,
    required String threadId,
    required String userId,
    required String role, // BUSINESS, AGENT, CUSTOMER
    required DateTime joinedAt,
    DateTime? lastReadAt,
    String? userName,
    String? userAvatarUrl,
  }) = _ChatParticipantSummary;
}

@freezed
class ChatMessageSummary with _$ChatMessageSummary {
  const factory ChatMessageSummary({
    required String id,
    required String threadId,
    required String senderId,
    required String content,
    String? mediaUrl,
    String? mediaType,
    required DateTime createdAt,
    String? senderName,
    String? senderRole,
  }) = _ChatMessageSummary;
}

@freezed
class BroadcastMessageSummary with _$BroadcastMessageSummary {
  const factory BroadcastMessageSummary({
    required String id,
    required String businessId,
    required String senderId,
    required String title,
    required String content,
    String? mediaUrl,
    required DateTime sentAt,
    String? senderName,
  }) = _BroadcastMessageSummary;
}

final myChatThreadsProvider = FutureProvider.family<List<ChatThreadSummary>, String>((ref, businessId) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final response = await dio.get('/businesses/$businessId/chat/threads');
  if (response.statusCode == 200) {
    return (response.data['data']['items'] as List).map((t) => ChatThreadSummary(
      id: t['id'],
      businessId: t['businessId'],
      orderId: t['orderId'],
      title: t['title'],
      createdAt: DateTime.parse(t['createdAt']),
      updatedAt: DateTime.parse(t['updatedAt']),
      participants: (t['participants'] as List).map((p) => ChatParticipantSummary(
        id: p['id'],
        threadId: p['threadId'],
        userId: p['userId'],
        role: p['role'],
        joinedAt: DateTime.parse(p['joinedAt']),
        lastReadAt: p['lastReadAt'] != null ? DateTime.parse(p['lastReadAt']) : null,
        userName: p['user']?['fullName'],
        userAvatarUrl: p['user']?['avatarUrl'],
      )).toList(),
      lastMessage: t['messages'] != null && (t['messages'] as List).isNotEmpty
          ? ChatMessageSummary(
              id: t['messages'][0]['id'],
              threadId: t['messages'][0]['threadId'],
              senderId: t['messages'][0]['senderId'],
              content: t['messages'][0]['content'],
              mediaUrl: t['messages'][0]['mediaUrl'],
              mediaType: t['messages'][0]['mediaType'],
              createdAt: DateTime.parse(t['messages'][0]['createdAt']),
              senderName: t['messages'][0]['sender']?['fullName'],
              senderRole: t['messages'][0]['senderRole'],
            )
          : null,
      unreadCount: t['unreadCount'],
    )).toList();
  }
  throw Exception('Failed to load chat threads');
});

final chatMessagesProvider = FutureProvider.family<List<ChatMessageSummary>, ({String businessId, String threadId, String? cursor})>((ref, params) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final queryParams = <String, dynamic>{'take': 50};
  if (params.cursor != null) queryParams['cursor'] = params.cursor;
  
  final response = await dio.get('/businesses/${params.businessId}/chat/threads/${params.threadId}/messages', queryParameters: queryParams);
  if (response.statusCode == 200) {
    return (response.data['data']['items'] as List).map((m) => ChatMessageSummary(
      id: m['id'],
      threadId: m['threadId'],
      senderId: m['senderId'],
      content: m['content'],
      mediaUrl: m['mediaUrl'],
      mediaType: m['mediaType'],
      createdAt: DateTime.parse(m['createdAt']),
      senderName: m['sender']?['fullName'],
      senderRole: m['senderRole'],
    )).toList();
  }
  throw Exception('Failed to load messages');
});

final broadcastsProvider = FutureProvider.family<List<BroadcastMessageSummary>, String>((ref, businessId) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final response = await dio.get('/businesses/$businessId/broadcast');
  if (response.statusCode == 200) {
    return (response.data['data']['items'] as List).map((b) => BroadcastMessageSummary(
      id: b['id'],
      businessId: b['businessId'],
      senderId: b['senderId'],
      title: b['title'],
      content: b['content'],
      mediaUrl: b['mediaUrl'],
      sentAt: DateTime.parse(b['sentAt']),
      senderName: b['sender']?['fullName'],
    )).toList();
  }
  throw Exception('Failed to load broadcasts');
});

// Socket.io connection for real-time chat
final chatSocketProvider = Provider<IO.Socket>((ref) {
  final socket = IO.io('http://localhost:3000', <String, dynamic>{
    'transports': ['websocket', 'polling'],
    'autoConnect': true,
    'auth': {'token': _getAccessTokenSync()},
  });
  
  ref.onDispose(() => socket.disconnect());
  return socket;
});

Future<String> _getAccessToken() async {
  return '';
}

String _getAccessTokenSync() {
  return '';
}