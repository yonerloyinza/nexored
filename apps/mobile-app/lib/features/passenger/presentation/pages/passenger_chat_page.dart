import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class PassengerChatPage extends HookConsumerWidget {
  final String tripId;
  const PassengerChatPage({super.key, required this.tripId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final messages = useState<List<Map<String, dynamic>>>([
      {'id': '1', 'content': 'Tu viaje sale a las 6:00 AM', 'sender': 'driver', 'time': '05:30'},
      {'id': '2', 'content': 'Perfecto, gracias!', 'sender': 'me', 'time': '05:32'},
      {'id': '3', 'content': 'Estamos en la parada de Holguín', 'sender': 'driver', 'time': '05:55'},
    ]);
    final newMessage = useTextEditingController();
    final scrollController = useScrollController();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Chat con Tripulación'),
        actions: [
          IconButton(
            icon: const Icon(Icons.wifi),
            onPressed: () {},
          ),
        ],
      ),
      body: Column(
        children: [
          // Connection status bar
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            color: Colors.green.withValues(alpha: 0.1),
            child: Row(
              children: [
                const Icon(Icons.wifi, size: 16, color: Colors.green),
                const SizedBox(width: 4),
                const Text('Conectado', style: TextStyle(color: Colors.green, fontSize: 12)),
              ],
            ),
          ),

          // Messages
          Expanded(
            child: ListView.builder(
              controller: scrollController,
              padding: const EdgeInsets.all(16),
              itemCount: messages.value.length,
              itemBuilder: (context, index) {
                final msg = messages.value[index];
                final isMe = msg['sender'] == 'me';
                return Align(
                  alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                  child: Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                    decoration: BoxDecoration(
                      color: isMe ? Theme.of(context).colorScheme.primary : Colors.grey.shade100,
                      borderRadius: BorderRadius.only(
                        topLeft: const Radius.circular(16),
                        topRight: const Radius.circular(16),
                        bottomLeft: isMe ? const Radius.circular(16) : const Radius.circular(4),
                        bottomRight: isMe ? const Radius.circular(4) : const Radius.circular(16),
                      ),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          msg['content'] as String,
                          style: TextStyle(
                            color: isMe ? Colors.white : Colors.black87,
                            fontSize: 14,
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          msg['time'] as String,
                          style: TextStyle(
                            color: isMe ? Colors.white70 : Colors.grey,
                            fontSize: 10,
                          ),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),

          // Input
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              color: Colors.white,
              border: Border(top: BorderSide(color: Colors.grey.shade200)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: newMessage,
                    decoration: const InputDecoration(
                      hintText: 'Escribe un mensaje...',
                      border: InputBorder.none,
                    ),
                    onSubmitted: (value) {
                      if (value.trim().isNotEmpty) {
                        messages.value = [...messages.value, {
                          'id': DateTime.now().toString(),
                          'content': value,
                          'sender': 'me',
                          'time': TimeOfDay.now().format(context),
                        }];
                        newMessage.clear();
                        Future.delayed(const Duration(milliseconds: 100), () {
                          scrollController.animateTo(
                            scrollController.position.maxScrollExtent,
                            duration: const Duration(milliseconds: 200),
                            curve: Curves.easeOut,
                          );
                        });
                      }
                    },
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.send),
                  onPressed: () {
                    if (newMessage.text.trim().isNotEmpty) {
                      messages.value = [...messages.value, {
                        'id': DateTime.now().toString(),
                        'content': newMessage.text,
                        'sender': 'me',
                        'time': TimeOfDay.now().format(context),
                      }];
                      newMessage.clear();
                    }
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}