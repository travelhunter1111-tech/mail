import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

// Mock email details data
const emailDetailsData: any = {
  '1': {
    id: '1',
    sender: 'GOG.COM',
    senderEmail: 'newsletter@emails.gog.com',
    replyTo: 'support@gog.com',
    recipientEmail: 'anurag03690@gmail.com',
    subject: 'Your exclusive discount: PTZCY79J - Grab legendary games now!',
    time: '10:25 pm',
    date: '29 Jan 2026, 10:25 pm',
    body: `Dear Gamer,

These legendary adventures are ready for you! We're excited to offer you an exclusive discount on some of the best games in our catalog.

Your unique discount code: PTZCY79J

This weekend only - save up to 80% on:
• The Witcher 3: Wild Hunt - Complete Edition
• Cyberpunk 2077
• Baldur's Gate 3
• And many more!

Don't miss out on this limited-time offer. Visit GOG.COM now and start your adventure!

Best regards,
The GOG Team`,
    isStarred: false,
  },
  '2': {
    id: '2',
    sender: 'TheSers Fund',
    senderEmail: 'alerts@thesersfund.com',
    replyTo: 'support@thesersfund.com',
    recipientEmail: 'anurag03690@gmail.com',
    subject: '[🔺LIVE...] Alpha vs. Beta: What Every Trader Must Know',
    time: '10:24 pm',
    date: '29 Jan 2026, 10:24 pm',
    body: `Hello Trader,

We're going LIVE to discuss the crucial differences between Alpha and Beta strategies that every serious trader needs to understand.

Join us for this exclusive session where we'll cover:
• Understanding market Alpha
• Beta correlation strategies
• Risk management techniques
• Live Q&A with our expert analysts

Session starts in 1 hour!

Click here to join: [Live Session Link]

See you there!

Best,
TheSers Fund Team`,
    isStarred: false,
  },
  '3': {
    id: '3',
    sender: 'TheSers Fund',
    senderEmail: 'alerts@thesersfund.com',
    replyTo: 'support@thesersfund.com',
    recipientEmail: 'anurag03690@gmail.com',
    subject: '[😎 48 h...] 20x$5K high stakes giveaway - Limited spots!',
    time: '9:49 pm',
    date: '29 Jan 2026, 9:49 pm',
    body: `Dear Valued Member,

Secure Your Spot Now!

We're hosting an exclusive high-stakes trading competition with incredible prizes:

🏆 Grand Prize: $5,000 cash
🥈 Runner-up: $3,000 trading credit
🥉 Third Place: $2,000 bonus

Plus 17 more prizes of $5K each!

Limited to 100 participants. Only 48 hours left to register.

Requirements:
• Active trading account
• Minimum 3 months trading history
• Complete risk assessment

Register now before spots fill up!

Good luck,
TheSers Fund`,
    isStarred: false,
  },
  '4': {
    id: '4',
    sender: 'hirist.tech',
    senderEmail: 'alerts@jobs.hirist.com',
    replyTo: 'contactus@hirist.com',
    recipientEmail: 'anurag03690@gmail.com',
    subject: 'Interesting Job Opportunity Atrium - Senior Full Stack Developer',
    time: '9:06 pm',
    date: '29 Jan 2026, 9:06 pm',
    body: `Hello Anurag Sharma,

Here's an interesting opportunity that matches your profile!

Position: Senior Full Stack Developer
Company: Atrium Technologies
Location: Bangalore / Remote
Experience: 5-8 years
Salary: ₹25-35 LPA

Key Requirements:
• Strong experience with React, Node.js, MongoDB
• Cloud platforms (AWS/Azure)
• Microservices architecture
• Team leadership experience

About Atrium:
Atrium Technologies is a leading fintech company revolutionizing digital payments in India. Join a team of passionate engineers building the future of finance.

Interested? Click here to apply or update your profile for better matches.

Best regards,
hirist.tech Team`,
    isStarred: false,
  },
  '5': {
    id: '5',
    sender: 'James from PipFarm',
    senderEmail: 'james@pipfarm.io',
    replyTo: 'james@pipfarm.io',
    recipientEmail: 'anurag03690@gmail.com',
    subject: 'Livestream this Sunday 🎥 Last Chance to Join Q&A',
    time: '8:09 pm',
    date: '29 Jan 2026, 8:09 pm',
    body: `Hey there!

Join me live this Sunday for Q&A about forex trading strategies and market analysis.

What we'll cover:
• Current market conditions
• My personal trading setup
• Risk management tips
• Your questions answered live

This is your last chance to register for this exclusive session. Limited to 500 participants.

Date: Sunday, 2nd February
Time: 3:00 PM EST

I'll be sharing some of my best strategies that have helped me achieve consistent profits over the last 5 years.

See you there!

James
PipFarm Trading Academy`,
    isStarred: false,
  },
  '6': {
    id: '6',
    sender: 'Customer Support',
    senderEmail: 'support@jmfinancial.com',
    replyTo: 'customercare@jmfinancial.com',
    recipientEmail: 'anurag03690@gmail.com',
    subject: 'Live trading session on Sunday, February 2nd',
    time: '7:48 pm',
    date: '29 Jan 2026, 7:48 pm',
    body: `Dear Sir/Madam,

This is to inform you about an upcoming live trading session hosted by JM Financial.

Session Details:
• Date: Sunday, February 2nd, 2026
• Time: 10:00 AM IST
• Platform: Zoom
• Duration: 2 hours

Topics Covered:
• Market outlook for February
• Stock recommendations
• Portfolio rebalancing strategies
• Q&A session

Please find attached important circulars from BSE and MCX regarding new trading regulations.

To join the session, register using the link below.

For any queries, feel free to contact us.

Best regards,
JM Financial Customer Support
Toll Free: 1800-XXX-XXXX`,
    isStarred: false,
  },
  '7': {
    id: '7',
    sender: 'LinkedIn',
    senderEmail: 'messages-noreply@linkedin.com',
    replyTo: 'support@linkedin.com',
    recipientEmail: 'anurag03690@gmail.com',
    subject: 'Weekly digest of content from your network',
    time: '7:40 pm',
    date: '29 Jan 2026, 7:40 pm',
    body: `Hi Anurag,

See what's happening in your network this week:

📊 Top Posts:
• "The Future of AI in Software Development" by Sarah Chen - 2,453 likes
• "5 Tips for Better Code Reviews" by Mike Johnson - 1,892 likes
• "Career Growth: When to Say No" by Priya Sharma - 3,201 likes

👥 Network Updates:
• 3 of your connections changed jobs
• 5 people viewed your profile
• You appeared in 12 searches

💼 Jobs you might be interested in:
• Senior React Developer at TechCorp
• Full Stack Engineer at StartupXYZ
• Lead Developer at Innovation Labs

Stay connected and engaged with your professional network.

Best,
The LinkedIn Team`,
    isStarred: false,
  },
};

export default function EmailDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const email = emailDetailsData[id as string] || emailDetailsData['1'];
  const [isStarred, setIsStarred] = useState(email.isStarred);
  const [showFullHeader, setShowFullHeader] = useState(false);

  const getAvatarColor = (sender: string) => {
    const colors = ['#EA4335', '#FBBC04', '#34A853', '#4285F4', '#AB47BC', '#00ACC1'];
    const index = sender.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const getInitial = (sender: string) => {
    return sender.charAt(0).toUpperCase();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2D2E30" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.topBarButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#E8EAED" />
        </TouchableOpacity>

        <View style={styles.topBarActions}>
          <TouchableOpacity style={styles.topBarButton}>
            <MaterialIcons name="archive" size={22} color="#E8EAED" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarButton}>
            <MaterialIcons name="delete" size={22} color="#E8EAED" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarButton}>
            <MaterialIcons name="mark-email-unread" size={22} color="#E8EAED" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.topBarButton}>
            <MaterialIcons name="more-vert" size={22} color="#E8EAED" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Email Header */}
        <View style={styles.emailHeader}>
          <View style={styles.subjectRow}>
            <Text style={styles.subject}>{email.subject}</Text>
            <TouchableOpacity onPress={() => setIsStarred(!isStarred)}>
              <Ionicons
                name={isStarred ? 'star' : 'star-outline'}
                size={22}
                color={isStarred ? '#F9AB00' : '#9AA0A6'}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.inboxBadge}>
            <Text style={styles.inboxBadgeText}>Inbox</Text>
          </View>
        </View>

        {/* Sender Info Card */}
        <View style={styles.senderCard}>
          <View style={styles.senderHeader}>
            <View
              style={[
                styles.senderAvatar,
                { backgroundColor: getAvatarColor(email.sender) },
              ]}
            >
              <Text style={styles.senderAvatarText}>{getInitial(email.sender)}</Text>
            </View>

            <View style={styles.senderInfo}>
              <View style={styles.senderNameRow}>
                <Text style={styles.senderName}>{email.sender}</Text>
                <Text style={styles.emailTime}>{email.time}</Text>
              </View>
              <TouchableOpacity
                style={styles.toMeRow}
                onPress={() => setShowFullHeader(!showFullHeader)}
              >
                <Text style={styles.toMeText}>to me</Text>
                <Ionicons
                  name={showFullHeader ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color="#9AA0A6"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.unsubscribeButton}>
              <Text style={styles.unsubscribeText}>Unsubscribe</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.moreButton}>
              <MaterialIcons name="more-vert" size={20} color="#9AA0A6" />
            </TouchableOpacity>
          </View>

          {/* Email Metadata */}
          {showFullHeader && (
            <View style={styles.emailMetadata}>
              <View style={styles.metadataRow}>
                <Text style={styles.metadataLabel}>From</Text>
                <Text style={styles.metadataValue}>{email.senderEmail}</Text>
              </View>
              <View style={styles.metadataRow}>
                <Text style={styles.metadataLabel}>Reply to</Text>
                <Text style={styles.metadataValue}>{email.replyTo}</Text>
              </View>
              <View style={styles.metadataRow}>
                <Text style={styles.metadataLabel}>To</Text>
                <Text style={styles.metadataValue}>{email.recipientEmail}</Text>
              </View>
              <View style={styles.metadataRow}>
                <Text style={styles.metadataLabel}>Date</Text>
                <Text style={styles.metadataValue}>{email.date}</Text>
              </View>
              <View style={styles.securityRow}>
                <MaterialIcons name="lock" size={13} color="#9AA0A6" />
                <Text style={styles.securityText}>Standard encryption (TLS).</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.securityLink}>See security details</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Email Body */}
        <View style={styles.emailBody}>
          <Text style={styles.bodyText}>{email.body}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="reply" size={20} color="#001D35" />
            <Text style={styles.actionButtonText}>Reply</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="forward" size={20} color="#001D35" />
            <Text style={styles.actionButtonText}>Forward</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.moreActionButton}>
            <MaterialIcons name="more-horiz" size={28} color="#9AA0A6" />
          </TouchableOpacity>
        </View>
      </ScrollView>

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
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    paddingVertical: 8,
    backgroundColor: '#2D2E30',
  },
  topBarButton: {
    padding: 12,
  },
  topBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  emailHeader: {
    padding: 16,
  },
  subjectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  subject: {
    flex: 1,
    color: '#E8EAED',
    fontSize: 22,
    fontWeight: '400',
    marginRight: 12,
    letterSpacing: 0.25,
  },
  inboxBadge: {
    backgroundColor: '#174EA6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  inboxBadgeText: {
    color: '#AECBFA',
    fontSize: 12,
    fontWeight: '500',
  },
  senderCard: {
    backgroundColor: '#2D2E30',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 8,
  },
  senderHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  senderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  senderAvatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  senderInfo: {
    flex: 1,
  },
  senderNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  senderName: {
    color: '#E8EAED',
    fontSize: 14,
    fontWeight: '500',
  },
  emailTime: {
    color: '#9AA0A6',
    fontSize: 12,
  },
  toMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toMeText: {
    color: '#9AA0A6',
    fontSize: 12,
    marginRight: 2,
  },
  unsubscribeButton: {
    marginLeft: 8,
  },
  unsubscribeText: {
    color: '#8AB4F8',
    fontSize: 13,
    fontWeight: '500',
  },
  moreButton: {
    padding: 4,
    marginLeft: 4,
  },
  emailMetadata: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#3C4043',
  },
  metadataRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  metadataLabel: {
    color: '#9AA0A6',
    fontSize: 13,
    width: 70,
  },
  metadataValue: {
    color: '#E8EAED',
    fontSize: 13,
    flex: 1,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  securityText: {
    color: '#9AA0A6',
    fontSize: 12,
    marginLeft: 4,
  },
  securityLink: {
    color: '#8AB4F8',
    fontSize: 12,
    marginTop: 4,
  },
  emailBody: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 16,
  },
  bodyText: {
    color: '#E8EAED',
    fontSize: 14,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 100,
    alignItems: 'center',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C2E7FF',
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
  },
  actionButtonText: {
    color: '#001D35',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 8,
  },
  moreActionButton: {
    padding: 8,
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