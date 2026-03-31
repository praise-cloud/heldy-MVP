import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, RefreshControl } from 'react-native';
import { theme } from '../../lib/theme';
import { AnimatedCard } from '../../components/common/AnimatedComponents';
import { dummyData } from '../../lib/dummyData';

export default function WalletScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [amount, setAmount] = useState('');

  const onRefresh = async () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); };

  const handleAddMoney = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setAmount('');
    setShowAddModal(false);
  };

  const { balance, transactions, stats } = dummyData.wallet;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.text} />}>
      <View style={styles.header}>
        <Text style={styles.title}>Wallet</Text>
      </View>

      <AnimatedCard>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>${balance.toFixed(2)}</Text>
          <View style={styles.balanceActions}>
            <TouchableOpacity style={styles.balanceBtn} onPress={() => setShowAddModal(true)}>
              <Text style={styles.balanceBtnText}>+ Add</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.balanceBtn, styles.balanceBtnOutline]}>
              <Text style={[styles.balanceBtnText, styles.balanceBtnTextOutline]}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </AnimatedCard>

      <AnimatedCard delay={50}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Quick Actions</Text>
        </View>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionItem} onPress={() => setShowAddModal(true)}>
            <View style={[styles.actionCircle, { backgroundColor: theme.colors.success + '20' }]}><Text style={styles.actionIcon}>+</Text></View>
            <Text style={styles.actionLabel}>Add Money</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionCircle, { backgroundColor: theme.colors.accent + '20' }]}><Text style={styles.actionIcon}>↑</Text></View>
            <Text style={styles.actionLabel}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionCircle, { backgroundColor: theme.colors.warning + '20' }]}><Text style={styles.actionIcon}>⊕</Text></View>
            <Text style={styles.actionLabel}>Request</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionCircle, { backgroundColor: theme.colors.gold + '20' }]}><Text style={styles.actionIcon}>↻</Text></View>
            <Text style={styles.actionLabel}>Top Up</Text>
          </TouchableOpacity>
        </View>
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Recent Transactions</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>
        {transactions.slice(0, 5).map((tx) => (
          <View key={tx.id} style={styles.txItem}>
            <View style={[styles.txIcon, { backgroundColor: tx.amount > 0 ? theme.colors.success + '20' : theme.colors.danger + '20' }]}>
              <Text style={styles.txIconText}>{tx.icon}</Text>
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txDesc}>{tx.title}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
            <Text style={[styles.txAmount, { color: tx.amount > 0 ? theme.colors.success : theme.colors.danger }]}>
              {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
            </Text>
          </View>
        ))}
      </AnimatedCard>

      <AnimatedCard delay={150}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Wallet Stats</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>${stats.monthlySpent}</Text>
            <Text style={styles.statLabel}>Monthly</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>${stats.yearlySpent}</Text>
            <Text style={styles.statLabel}>Yearly</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>${stats.savedThisMonth}</Text>
            <Text style={styles.statLabel}>Saved</Text>
          </View>
        </View>
      </AnimatedCard>

      <Modal visible={showAddModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowAddModal(false)}>
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Add Money</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              placeholderTextColor={theme.colors.textTertiary}
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
            <Text style={styles.currency}>USD</Text>
            <TouchableOpacity style={styles.addMoneyBtn} onPress={handleAddMoney}>
              <Text style={styles.addMoneyBtnText}>Add Money</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelBtn}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingTop: 50, paddingBottom: 120 },
  header: { marginBottom: theme.spacing.lg },
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  balanceCard: { alignItems: 'center', padding: theme.spacing.lg },
  balanceLabel: { fontSize: 13, color: theme.colors.textTertiary, marginBottom: 4 },
  balanceAmount: { fontSize: 42, fontWeight: '700', color: theme.colors.text, letterSpacing: -1, marginBottom: 16 },
  balanceActions: { flexDirection: 'row', gap: 12 },
  balanceBtn: { backgroundColor: theme.colors.accent, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24 },
  balanceBtnText: { color: theme.colors.primary, fontWeight: '600', fontSize: 14 },
  balanceBtnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.colors.border },
  balanceBtnTextOutline: { color: theme.colors.text },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: theme.colors.text },
  seeAll: { fontSize: 13, color: theme.colors.accent },
  actionsGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  actionItem: { alignItems: 'center' },
  actionCircle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  actionIcon: { fontSize: 20, color: theme.colors.text },
  actionLabel: { fontSize: 11, color: theme.colors.textSecondary },
  txItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  txIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  txIconText: { fontSize: 16 },
  txInfo: { flex: 1 },
  txDesc: { fontSize: 14, color: theme.colors.text },
  txDate: { fontSize: 11, color: theme.colors.textTertiary, marginTop: 2 },
  txAmount: { fontSize: 14, fontWeight: '600' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 8 },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 20, fontWeight: '600', color: theme.colors.text },
  statLabel: { fontSize: 11, color: theme.colors.textSecondary, marginTop: 4 },
  statDivider: { width: 1, height: 40, backgroundColor: theme.colors.border },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: theme.colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: theme.spacing.xl, alignItems: 'center', paddingBottom: 40 },
  modalHandle: { width: 36, height: 4, backgroundColor: theme.colors.textTertiary, borderRadius: 2, marginBottom: 20 },
  modalTitle: { fontSize: 22, fontWeight: '600', color: theme.colors.text, marginBottom: 24 },
  amountInput: { fontSize: 48, fontWeight: '600', color: theme.colors.text, textAlign: 'center', marginBottom: 4 },
  currency: { fontSize: 14, color: theme.colors.textTertiary, marginBottom: 24 },
  addMoneyBtn: { backgroundColor: theme.colors.accent, width: '100%', borderRadius: 12, padding: 16, alignItems: 'center' },
  addMoneyBtnText: { color: theme.colors.primary, fontWeight: '600', fontSize: 16 },
  cancelBtn: { fontSize: 15, color: theme.colors.textSecondary, marginTop: 16 },
});