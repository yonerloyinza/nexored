import 'package:flutter/material.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class ChatPage extends HookConsumerWidget {
  const ChatPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // const messages = [
//     {id: 1, content: Hola, sender: me, time: 14:30},
//     {id: 2, content: Sale a las 6:00 AM, sender: other, time: 14:32},
//     {id: 3, content: Perfecto, sender: me, time: 14:33},
//     {id: 4, content: Sí, sender: other, time: 14:35},


    return Scaffold(
      appBar: AppBar(
        title: const Text('Chat'),
        actions: [
          IconButton(
            icon: const Icon(Icons.more_vert),
            onPressed: () {},
          ),
        ],
      ),
      body: Column(
        children: [
          // Chat thread list
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(12),
              itemCount: 3,
              itemBuilder: (context, index) {
                final chats = [
                  {'name': 'Carlos (Chófer)', 'lastMessage': 'Sale a las 6:00 AM', 'time': '14:35', 'unread': 2},
                  {'name': ' María (Agente)', 'lastMessage': 'Gracias por la venta', 'time': '12:00', 'unread': 0},
                  {'name': 'Ana (Cajera)', 'lastMessage': 'El pedido está listo', 'time': '10:30', 'unread': 1},
                ];
                final chat = chats[index];
                return Card(
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    leading: CircleAvatar(
                      backgroundColor: Colors.grey.shade200,
                      child: Text(
                        (chat['name'] as String).substring(0, 1),
                        style: const TextStyle(fontWeight: FontWeight.bold),
                      ),
                    ),
                    title: Text(chat['name'] as String, style: const TextStyle(fontWeight: FontWeight.w600)),
                    subtitle: Text(
                      chat['lastMessage'] as String,
                      style: const TextStyle(fontSize: 13, color: Colors.grey),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    trailing: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(chat['time'] as String, style: const TextStyle(fontSize: 11, color: Colors.grey)),
                        if ((chat['unread'] as int) > 0)
                          Container(
                            margin: const EdgeInsets.only(top: 2),
                            padding: const EdgeInsets.all(4),
                            decoration: const BoxDecoration(color: Colors.red, shape: BoxShape.circle),
                            child: Text(
                              (chat['unread'] as int).toString(),
                              style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold),
                            ),
                          ),
                      ],
                    ),
                    onTap: () {},
                  ),
                );
              },
            ),
          ),

          // Floating action button for new chat
          FloatingActionButton(
            onPressed: () {},
            child: const Icon(Icons.add),
          ),
        ],
      ),
    );
  }
}