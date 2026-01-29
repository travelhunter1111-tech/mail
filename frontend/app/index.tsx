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
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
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
    isImportant: false,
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
    isImportant: false,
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
    isImportant: false,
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
    isImportant: false,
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
    isImportant: false,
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
    isImportant: false,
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
    isImportant: false,
  },
];

export default function Index() {
  const router = useRouter();

  const renderEmailItem = ({ item }: { item: any }) => {
    const getAvatarColor = (sender: string) => {
      const colors = ['#EA4335', '#FBBC04', '#34A853', '#4285F4', '#AB47BC', '#00ACC1'];
      const index = sender.charCodeAt(0) % colors.length;
      return colors[index];
    };

    const getInitial = (sender: string) => {
      if (sender.includes('hirist.tech')) {
        return 'hir';
      }
      if (sender.includes('GOG')) {
        return 'gog';
      }
      return sender.charAt(0).toUpperCase();
    };

    return (
      <TouchableOpacity 
        style={[styles.emailItem, !item.isRead && styles.emailItemUnread]}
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
              <Ionicons name="logo-linkedin" size={22} color="#fff" />
            ) : item.sender.includes('JM Financial') || item.sender.includes('Customer Support') ? (
              <Text style={styles.avatarText}>C</Text>
            ) : (
              <Text style={styles.avatarText}>{getInitial(item.sender)}</Text>
            )}
          </View>

          <View style={styles.emailDetails}>
            <View style={styles.emailHeader}>
              <Text style={[styles.senderName, !item.isRead && styles.senderNameUnread]} numberOfLines={1}>
                {item.sender}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>

            <View style={styles.subjectRow}>
              <Text style={[styles.subject, !item.isRead && styles.subjectUnread]} numberOfLines={1}>
                {item.subject}
              </Text>
            </View>

            {item.preview ? (
              <Text style={styles.preview} numberOfLines={1}>
                {item.preview}
              </Text>
            ) : null}

            {item.hasAttachment && item.attachments && (
              <View style={styles.attachmentsContainer}>
                <MaterialIcons name="attach-file" size={12} color="#5F6368" />
                {item.attachments.map((att: string, index: number) => (
                  <View key={index} style={styles.attachmentChip}>
                    <MaterialCommunityIcons name="file-pdf-box" size={12} color="#D93025" />
                    <Text style={styles.attachmentText}>{att}</Text>
                  </View>
                ))}
                {item.attachments.length > 2 && (
                  <Text style={styles.moreAttachments}>+{item.attachments.length - 2}</Text>
                )}
              </View>
            )}
          </View>

          <TouchableOpacity style={styles.starButton}>
            <Ionicons
              name={item.isStarred ? 'star' : 'star-outline'}
              size={20}
              color={item.isStarred ? '#F9AB00' : '#5F6368'}
            />
          </TouchableOpacity>
        </View>
        {!item.isRead && <View style={styles.unreadIndicator} />}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#202124" />
      
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color="#E8EAED" />
        </TouchableOpacity>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#9AA0A6" style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>Search in emails</Text>
        </View>

        <TouchableOpacity style={styles.profileButton}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileText}>A</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Inbox Header */}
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
            <MaterialIcons name="mail-outline" size={24} color="#9AA0A6" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>99+</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomNavItem}>
          <MaterialIcons name="videocam" size={24} color="#9AA0A6" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#202124',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#2D2E30',
    elevation: 2,
  },
  menuButton: {
    padding: 8,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3C4043',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchPlaceholder: {
    color: '#9AA0A6',
    fontSize: 16,
  },
  profileButton: {
    padding: 4,
  },
  profileAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EA4335',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  inboxHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#202124',
  },
  inboxTitle: {
    color: '#E8EAED',
    fontSize: 22,
    fontWeight: '400',
    letterSpacing: 0.25,
  },
  listContent: {
    paddingBottom: 100,
  },
  emailItem: {
    backgroundColor: '#2D2E30',
    marginHorizontal: 0,
    marginBottom: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    position: 'relative',
  },
  emailItemUnread: {
    backgroundColor: '#28292C',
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
    marginRight: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  emailDetails: {
    flex: 1,
    marginRight: 12,
  },
  emailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  senderName: {
    color: '#E8EAED',
    fontSize: 14,
    fontWeight: '400',
    flex: 1,
  },
  senderNameUnread: {
    fontWeight: '500',
  },
  time: {
    color: '#9AA0A6',
    fontSize: 12,
    marginLeft: 8,
  },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  subject: {
    color: '#9AA0A6',
    fontSize: 14,
    fontWeight: '400',
    flex: 1,
  },
  subjectUnread: {
    color: '#E8EAED',
    fontWeight: '500',
  },
  preview: {
    color: '#9AA0A6',
    fontSize: 14,
    marginTop: 2,
  },
  attachmentsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  attachmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3C4043',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 3,
    marginLeft: 6,
  },
  attachmentText: {
    color: '#E8EAED',
    fontSize: 11,
    marginLeft: 3,
  },
  moreAttachments: {
    color: '#9AA0A6',
    fontSize: 11,
    marginLeft: 6,
  },
  starButton: {
    padding: 4,
  },
  unreadIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: '#1A73E8',
  },
  composeButton: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    backgroundColor: '#C2E7FF',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  composeText: {
    color: '#001D35',
    fontSize: 15,
    fontWeight: '500',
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
    backgroundColor: '#2D2E30',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#3C4043',
  },
  bottomNavItem: {
    padding: 12,
  },
  badgeContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    backgroundColor: '#D93025',
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '600',
  },
});