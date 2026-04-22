import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View, Modal, TouchableOpacity } from 'react-native';
import { scale, moderateScale, verticalScale } from 'react-native-size-matters';

interface DetailTransactionProps {
  visible: boolean;
  onClose: () => void;
  amount: string;
  status: string;
  name: string;
  date: string;
  transactionId: string;
  fees: string;
  number: string;
  note?: string; 
}

const RowItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.item}>{value}</Text>
  </View>
);

const DetailTransaction: React.FC<DetailTransactionProps> = ({
  visible,
  onClose,
  amount,
  status,
  name,
  date,
  transactionId,
  fees,
  number,
  note,
}) => {
  return (
    <Modal visible={visible} transparent={true} animationType="slide">
        <View style={styles.overlay}>

      <View style={styles.container}>
      <View style={{ alignItems: "center", marginBottom: verticalScale(10) }}>
  <View style={{ 
    borderBottomWidth: scale(3), 
    borderColor: "#ccc", 
    width: scale(50), 
    borderRadius: moderateScale(2) 
  }} />
</View>
        <View style={styles.header}>
          <Text style={styles.title}>Détail de la transaction</Text>
          <TouchableOpacity 
              onPress={onClose}
              style={{backgroundColor: "#cccccc90", width: scale(30), justifyContent: "center", alignItems: "center", borderRadius: moderateScale(5)}}
            >
            <Feather name="x" size={scale(22)} color="#333" />
          </TouchableOpacity>
        </View>

        <Text style={styles.amount}>{amount}</Text>

        <View style={styles.statusRow}>
          <Feather name="check" size={scale(18)} color="green" />
          <Text style={styles.statusText}>{status}</Text>
        </View>

        <View style={styles.card}>
          <RowItem label="Nom" value={name} />
          <RowItem label="Numéro" value={number} />
          <RowItem label="Date" value={date} />
          <RowItem label="Id de la transaction" value={transactionId} />
          <RowItem label="Frais" value={fees} />
          {note && <RowItem label="Note" value={note} />}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.button, styles.butttonCancel]}>
            <Feather name="copy" size={scale(20)} color="#2A4793" />
            <Text style={styles.buttonTextCancel}>Copier l'Id</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.buttonShard]}>
            <Feather name="share-2" size={scale(20)} color="#fff" />
            <Text style={styles.buttonTextShard}>Partager</Text>
          </TouchableOpacity>
        </View>
      </View>
        </View>
    </Modal>
  );
};

export default DetailTransaction;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "flex-end", 
        backgroundColor: "rgba(0,0,0,0.3)",
    },
  container: {
    flexDirection: 'column',
    backgroundColor: "#fff",
    margin: scale(20),
    borderRadius: moderateScale(15),
    padding: scale(15),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: verticalScale(8),
  },
  title: {
    color: "#2A4793",
    fontSize: moderateScale(18),
    fontWeight: "700",
  },
  amount: {
    fontSize: moderateScale(24),
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: verticalScale(10),
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: verticalScale(5),
  },
  statusText: {
    marginLeft: scale(5),
    fontSize: moderateScale(14),
    color: "green",
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(15),
    marginVertical: verticalScale(10),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(10),
  },
  label: {
    color: "#555",
    fontSize: moderateScale(14),
  },
  item: {
    fontSize: moderateScale(16),
    fontWeight: "bold",
    color: "#333",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: verticalScale(10),
    gap: scale(10)
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(15),
    paddingHorizontal: scale(25),
    borderRadius: moderateScale(8),
    gap: scale(5)
  },
  buttonTextShard: {
      marginLeft: scale(5),
      fontSize: moderateScale(15),
      color: "#fff",
  },
  buttonTextCancel: {
      marginLeft: scale(5),
      fontSize: moderateScale(15),
      color: "#2A4793",
  },
  buttonShard: {
    backgroundColor: "#2A4793",
  },
  butttonCancel: {
    borderColor: "#2A4793",
    borderWidth: scale(1),
    color: "#2A4793",
  }
});
