import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

const CreditCardMicrofrontend = ({ user, onLogout }) => {
  const isPremium = user?.accountType === 'premium';

  const creditCardData = {
    premium: {
      cardNumber: '**** **** **** 1234',
      balance: '$15,750.00',
      creditLimit: '$25,000.00',
      availableCredit: '$9,250.00',
      rewards: '2,450 points'
    },
    standard: {
      cardNumber: '**** **** **** 5678',
      balance: '$3,200.00',
      creditLimit: '$10,000.00',
      availableCredit: '$6,800.00',
      rewards: '320 points'
    }
  };

  const cardData = creditCardData[user?.accountType] || creditCardData.standard;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome, {user?.name}!</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.card, isPremium && styles.premiumCard]}>
        <Text style={styles.cardTitle}>
          {isPremium ? 'Premium Credit Card' : 'Standard Credit Card'}
        </Text>
        <Text style={styles.cardNumber}>{cardData.cardNumber}</Text>
        <Text style={styles.cardHolder}>{user?.name}</Text>
      </View>

      <View style={styles.balanceSection}>
        <Text style={styles.sectionTitle}>Account Overview</Text>
        
        <View style={styles.balanceItem}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceValue}>{cardData.balance}</Text>
        </View>

        <View style={styles.balanceItem}>
          <Text style={styles.balanceLabel}>Credit Limit</Text>
          <Text style={styles.balanceValue}>{cardData.creditLimit}</Text>
        </View>

        <View style={styles.balanceItem}>
          <Text style={styles.balanceLabel}>Available Credit</Text>
          <Text style={[styles.balanceValue, styles.availableCredit]}>
            {cardData.availableCredit}
          </Text>
        </View>

        {isPremium && (
          <View style={styles.balanceItem}>
            <Text style={styles.balanceLabel}>Reward Points</Text>
            <Text style={[styles.balanceValue, styles.rewards]}>
              {cardData.rewards}
            </Text>
          </View>
        )}
      </View>

      {isPremium && (
        <View style={styles.premiumFeatures}>
          <Text style={styles.sectionTitle}>Premium Benefits</Text>
          <Text style={styles.benefit}>• 2x Reward Points</Text>
          <Text style={styles.benefit}>• Airport Lounge Access</Text>
          <Text style={styles.benefit}>• Concierge Service</Text>
          <Text style={styles.benefit}>• Travel Insurance</Text>
        </View>
      )}

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Pay Bill</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>View Statements</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Transaction History</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  logoutButton: {
    padding: 8,
    backgroundColor: '#e74c3c',
    borderRadius: 5
  },
  logoutText: {
    color: 'white',
    fontSize: 14
  },
  card: {
    margin: 20,
    padding: 20,
    backgroundColor: '#34495e',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8
  },
  premiumCard: {
    backgroundColor: '#2c3e50',
    borderWidth: 2,
    borderColor: '#f39c12'
  },
  cardTitle: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20
  },
  cardNumber: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    letterSpacing: 2
  },
  cardHolder: {
    color: 'white',
    fontSize: 14,
    textTransform: 'uppercase'
  },
  balanceSection: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50'
  },
  balanceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1'
  },
  balanceLabel: {
    fontSize: 16,
    color: '#7f8c8d'
  },
  balanceValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  availableCredit: {
    color: '#27ae60'
  },
  rewards: {
    color: '#f39c12'
  },
  premiumFeatures: {
    margin: 20,
    padding: 20,
    backgroundColor: '#fff3cd',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#f39c12'
  },
  benefit: {
    fontSize: 14,
    color: '#856404',
    marginBottom: 5
  },
  quickActions: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  actionButton: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center'
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
});

export default CreditCardMicrofrontend;