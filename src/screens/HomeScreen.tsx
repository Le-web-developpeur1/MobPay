import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/home/Header';
import BalanceCard from '../components/home/BalanceCard';
import Services from '../components/home/services/Services';
import CarteInfo from '../components/home/caroussel/CarteInfo';
import RecentesTransaction from '../components/Transactions/RecentesTrans';
export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#2A47931A"}} edges={["top"]}>
        <Header/>
        <BalanceCard/>
        <ScrollView
            showsVerticalScrollIndicator={false}
        >
            <Services/>
            <CarteInfo/>
            <RecentesTransaction/>
        </ScrollView>
    </SafeAreaView>
  );
}