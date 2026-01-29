import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Mock email data
const mockEmails = [
  {
    id: '1',
    sender: 'GOG.COM',
    avatar: 'GOG',
    subject: 'Your exclusive discount: PTZCY79J...',
    preview: 'These legendary adventures are read...',
    time: '10:25 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '2',
    sender: 'TheSers Fund',
    avatar: 'T',
    subject: '[🔺LIVE...] Alpha vs. Beta: What Eve...',
    preview: '',
    time: '10:24 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '3',
    sender: 'TheSers Fund',
    avatar: 'T',
    subject: '[😎 48 h...] 20x$5K high stakes give...',
    preview: 'Secure Your Spot Now!',
    time: '9:49 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '4',
    sender: 'hirist.tech',
    avatar: 'hirist.tech',
    subject: 'Interesting Job Opportunity Atrium...',
    preview: 'Hello Anurag sharma, Here\'s an interes...',
    time: '9:06 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '5',
    sender: 'James from PipFarm',
    avatar: 'J',
    subject: 'Livestream this Sunday 🎥 Last Ch...',
    preview: 'Join me live this Sunday for Q&A abo...',
    time: '8:09 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '6',
    sender: 'Customer Support',
    avatar: 'JM Financial',
    subject: 'Live trading session on Sunday, Feb...',
    preview: 'Dear Sir/Madam, This is to inform you...',
    time: '7:48 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: true,
    attachments: ['BSE_Circu...', 'MCX_Circ'],
  },
  {
    id: '7',
    sender: 'LinkedIn',
    avatar: 'in',
    subject: 'Weekly digest of content from your...',
    preview: 'See what\'s happening in your network...',
    time: '7:40 pm',
    isRead: false,
    isStarred: false,
    hasAttachment: false,
  },
];

export default function Index() {
  const router = useRouter();

  const renderEmailItem = ({ item }: { item: any }) => {
    const getAvatarColor = (sender: string) => {
      const colors = ['#F59E0B', '#8B5CF6', '#EF4444', '#10B981', '#3B82F6', '#EC4899'];
      const index = sender.charCodeAt(0) % colors.length;
      return colors[index];
    };

    const getInitial = (sender: string) => {
      if (sender.includes('hirist.tech') || sender.includes('GOG')) {
        return sender.substring(0, 3).toLowerCase();
      }
      return sender.charAt(0).toUpperCase();
    };

    return (
      <TouchableOpacity 
        style={styles.emailItem}
        onPress={() => router.push(`/email/${item.id}`)}
        activeOpacity={0.7}
      >
        <View style={styles.emailContent}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: getAvatarColor(item.sender) },
            ]}
          >
            {item.sender === 'LinkedIn' ? (
              <Ionicons name="logo-linkedin" size={24} color="#fff" />
            ) : item.sender.includes('JM Financial') ? (
              <MaterialCommunityIcons name="finance" size={20} color="#fff" />
            ) : (
              <Text style={styles.avatarText}>{getInitial(item.sender)}</Text>
            )}
          </View>

          <View style={styles.emailDetails}>
            <View style={styles.emailHeader}>
              <Text style={styles.senderName} numberOfLines={1}>
                {item.sender}
              </Text>
              <View style={styles.timeContainer}>
                <Text style={styles.time}>{item.time}</Text>
                {!item.isRead && <View style={styles.unreadDot} />}
              </View>
            </View>

            <Text style={styles.subject} numberOfLines={1}>
              {item.subject}
            </Text>

            {item.preview ? (
              <Text style={styles.preview} numberOfLines={1}>
                {item.preview}
              </Text>
            ) : null}

            {item.hasAttachment && item.attachments && (
              <View style={styles.attachmentsContainer}>
                {item.attachments.map((att: string, index: number) => (
                  <View key={index} style={styles.attachmentChip}>
                    <MaterialCommunityIcons name="file-pdf-box" size={14} color="#EF4444" />
                    <Text style={styles.attachmentText}>{att}</Text>
                  </View>
                ))}
                {item.attachments.length > 2 && (
                  <Text style={styles.moreAttachments}>+2</Text>
                )}
              </View>
            )}
          </View>

          <TouchableOpacity style={styles.starButton}>
            <Ionicons
              name={item.isStarred ? 'star' : 'star-outline'}
              size={24}
              color={item.isStarred ? '#FCD34D' : '#6B7280'}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1F2937" />
      
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color="#E5E7EB" />
        </TouchableOpacity>

        <View style={styles.searchBar}>
          <Text style={styles.searchPlaceholder}>Search in emails</Text>
        </View>

        <TouchableOpacity style={styles.profileButton}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileText}>A</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Inbox Label */}
      <View style={styles.inboxHeader}>
        <Text style={styles.inboxTitle}>Inbox</Text>
      </View>

      {/* Email List */}
      <FlatList
        data={mockEmails}
        renderItem={renderEmailItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Compose Button */}
      <TouchableOpacity style={styles.composeButton}>
        <Ionicons name="create" size={24} color="#fff" />
        <Text style={styles.composeText}>Compose</Text>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.bottomNavItem}>
          <View style={styles.badgeContainer}>
            <Ionicons name="mail" size={24} color="#9CA3AF" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>99+</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavItem}>
          <Ionicons name="videocam" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1F2937',
  },
  menuButton: {
    padding: 8,
  },
  searchBar: {
    flex: 1,
    backgroundColor: '#374151',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 12,
  },
  searchPlaceholder: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  profileButton: {
    padding: 4,
  },
  profileAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  inboxHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#111827',
  },
  inboxTitle: {
    color: '#E5E7EB',
    fontSize: 20,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 100,
  },
  emailItem: {
    backgroundColor: '#1F2937',
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 8,
    padding: 12,
  },
  emailContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  emailDetails: {
    flex: 1,
    marginRight: 8,
  },
  emailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  senderName: {
    color: '#E5E7EB',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    color: '#9CA3AF',
    fontSize: 12,
    marginRight: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
  },
  subject: {
    color: '#E5E7EB',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  preview: {
    color: '#9CA3AF',
    fontSize: 13,
    marginBottom: 4,
  },
  attachmentsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  attachmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
  },
  attachmentText: {
    color: '#E5E7EB',
    fontSize: 11,
    marginLeft: 4,
  },
  moreAttachments: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  starButton: {
    padding: 4,
  },
  composeButton: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    backgroundColor: '#2563EB',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  composeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#374151',
  },
  bottomNavItem: {
    padding: 8,
  },
  badgeContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    minWidth: 28,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});