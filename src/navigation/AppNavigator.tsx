import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Calendar, Receipt, ShieldCheck } from 'lucide-react-native';

import { RootStackParamList } from '../types/navigation';
import { Colors, Typography } from '../theme/tokens';

import {
  Splash01,
  Welcome02,
  PhoneLogin03,
  OtpVerify04,
  PrivacyIntro05,
  SetupSalary06,
  SetupShift07,
  SetupOtRates08,
  PrivacyPolicy40,
} from '../screens/OnboardingScreens';
import {
  LockReminder09,
  HomeScreen10,
  LogHours11,
  HomeSaved12,
  CalendarScreen13,
  DayDetail14,
  Notifications15,
  AccountSettings16,
  CalendarOct36,
  NotificationsRead37,
} from '../screens/DailyLogScreens';
import {
  PayslipList17,
  ScanFrame18,
  ScanDetected19,
  PayslipChecking20,
  ScanBlurry21,
  VerifyOcr22,
  EditOcrNumber23,
  CompareResult24,
  WeekdayOtDetail25,
  SundayOtDetail26,
  PayslipMatched27,
  WeekdayOtFull38,
  LegalArt98_39,
} from '../screens/PayslipScreens';
import {
  BhxhScreen28,
  BhxhMonthDetail29,
  ActionSteps30,
  WriteRequest31,
  PreviewStatement32,
  RequestPrepared33,
  RequestTracker34,
  CompanyReply35,
} from '../screens/BhxhActionScreens';
import {
  UtilitiesHub41,
  WeeklyShift42,
  ShiftDetail43,
  SwapShift44,
  ConfirmSwap45,
  OtOverview46,
  OtPlan47,
  LogReminderSetting48,
} from '../screens/ShiftUtilitiesScreens';
import {
  LeaveFund49,
  CreateLeave50,
  ReviewLeave51,
  LeaveSaved52,
  LeaveHistory53,
  LeaveDetail54,
  Holidays55,
  MonthlySummary56,
} from '../screens/LeaveSummaryScreens';
import {
  IncomeReport57,
  IncomeDetail58,
  Allowances59,
  AllowanceDetail60,
  Deductions61,
  DeductionDetail62,
  PaydayEstimate63,
  ExportReport64,
} from '../screens/IncomeReportScreens';
import {
  BhxhProfile65,
  InputBhxh66,
  CheckBhxhData67,
  SavedBhxh68,
  BhxhHistory69,
  MyEvidence70,
  EvidenceDetail71,
  BhxhReminder72,
} from '../screens/BhxhEvidenceScreens';
import {
  RequestDossier73,
  DossierDetail74,
  FollowUpReminder75,
  BackpayReceived76,
  SupportCenter77,
  ReconcileGuide78,
  DataManagement79,
  ExportComplete80,
  ScreenDirectory,
} from '../screens/DossierSupportScreens';

type TabParamList = {
  HomeTab: undefined;
  CalendarTab: undefined;
  PayslipsTab: undefined;
  BhxhTab: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const MainTabs: React.FC<NativeStackScreenProps<RootStackParamList, 'MainTabs'>> = ({
  route,
  navigation,
}) => {
  const initialTab = route.params?.initialTab || 'HomeTab';

  useEffect(() => {
    if (route.params?.initialTab) {
      // Allow deep-switching tabs when navigated with params
      (navigation as unknown as { navigate: (name: string) => void }).navigate(route.params.initialTab);
    }
  }, [route.params?.initialTab, navigation]);

  return (
    <Tab.Navigator
      initialRouteName={initialTab}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.ink3,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.line,
          borderTopWidth: 1,
          height: 66,
          paddingTop: 6,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontFamily: Typography.caption.fontFamily,
          fontSize: 11,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen10}
        options={{
          title: 'Hôm nay',
          tabBarIcon: ({ color, focused }) => (
            <Home size={22} color={color} strokeWidth={focused ? 2.2 : 1.75} />
          ),
        }}
      />
      <Tab.Screen
        name="CalendarTab"
        component={CalendarScreen13}
        options={{
          title: 'Ngày công',
          tabBarIcon: ({ color, focused }) => (
            <Calendar size={22} color={color} strokeWidth={focused ? 2.2 : 1.75} />
          ),
        }}
      />
      <Tab.Screen
        name="PayslipsTab"
        component={PayslipList17}
        options={{
          title: 'Phiếu lương',
          tabBarIcon: ({ color, focused }) => (
            <Receipt size={22} color={color} strokeWidth={focused ? 2.2 : 1.75} />
          ),
        }}
      />
      <Tab.Screen
        name="BhxhTab"
        component={BhxhScreen28}
        options={{
          title: 'BHXH',
          tabBarIcon: ({ color, focused }) => (
            <ShieldCheck size={22} color={color} strokeWidth={focused ? 2.2 : 1.75} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash01"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.bg },
        }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />

        {/* Section 01: 01-08 */}
        <Stack.Screen name="Splash01" component={Splash01} />
        <Stack.Screen name="Welcome02" component={Welcome02} />
        <Stack.Screen name="PhoneLogin03" component={PhoneLogin03} />
        <Stack.Screen name="OtpVerify04" component={OtpVerify04} />
        <Stack.Screen name="PrivacyIntro05" component={PrivacyIntro05} />
        <Stack.Screen name="SetupSalary06" component={SetupSalary06} />
        <Stack.Screen name="SetupShift07" component={SetupShift07} />
        <Stack.Screen name="SetupOtRates08" component={SetupOtRates08} />

        {/* Section 02: 09-16 */}
        <Stack.Screen name="LockReminder09" component={LockReminder09} />
        <Stack.Screen
          name="LogHours11"
          component={LogHours11}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen name="HomeSaved12" component={HomeSaved12} />
        <Stack.Screen name="DayDetail14" component={DayDetail14} />
        <Stack.Screen name="Notifications15" component={Notifications15} />
        <Stack.Screen name="AccountSettings16" component={AccountSettings16} />

        {/* Section 03: 17-27 */}
        <Stack.Screen name="ScanFrame18" component={ScanFrame18} />
        <Stack.Screen name="ScanDetected19" component={ScanDetected19} />
        <Stack.Screen name="PayslipChecking20" component={PayslipChecking20} />
        <Stack.Screen name="ScanBlurry21" component={ScanBlurry21} />
        <Stack.Screen name="VerifyOcr22" component={VerifyOcr22} />
        <Stack.Screen name="EditOcrNumber23" component={EditOcrNumber23} />
        <Stack.Screen name="CompareResult24" component={CompareResult24} />
        <Stack.Screen name="WeekdayOtDetail25" component={WeekdayOtDetail25} />
        <Stack.Screen name="SundayOtDetail26" component={SundayOtDetail26} />
        <Stack.Screen name="PayslipMatched27" component={PayslipMatched27} />

        {/* Section 04: 28-35 */}
        <Stack.Screen name="BhxhMonthDetail29" component={BhxhMonthDetail29} />
        <Stack.Screen name="ActionSteps30" component={ActionSteps30} />
        <Stack.Screen name="WriteRequest31" component={WriteRequest31} />
        <Stack.Screen name="PreviewStatement32" component={PreviewStatement32} />
        <Stack.Screen name="RequestPrepared33" component={RequestPrepared33} />
        <Stack.Screen name="RequestTracker34" component={RequestTracker34} />
        <Stack.Screen name="CompanyReply35" component={CompanyReply35} />

        {/* Section 05: 36-40 */}
        <Stack.Screen name="CalendarOct36" component={CalendarOct36} />
        <Stack.Screen name="NotificationsRead37" component={NotificationsRead37} />
        <Stack.Screen name="WeekdayOtFull38" component={WeekdayOtFull38} />
        <Stack.Screen name="LegalArt98_39" component={LegalArt98_39} />
        <Stack.Screen name="PrivacyPolicy40" component={PrivacyPolicy40} />

        {/* Section 08: 41-48 */}
        <Stack.Screen name="UtilitiesHub41" component={UtilitiesHub41} />
        <Stack.Screen name="WeeklyShift42" component={WeeklyShift42} />
        <Stack.Screen name="ShiftDetail43" component={ShiftDetail43} />
        <Stack.Screen name="SwapShift44" component={SwapShift44} />
        <Stack.Screen name="ConfirmSwap45" component={ConfirmSwap45} />
        <Stack.Screen name="OtOverview46" component={OtOverview46} />
        <Stack.Screen name="OtPlan47" component={OtPlan47} />
        <Stack.Screen name="LogReminderSetting48" component={LogReminderSetting48} />

        {/* Section 09: 49-56 */}
        <Stack.Screen name="LeaveFund49" component={LeaveFund49} />
        <Stack.Screen name="CreateLeave50" component={CreateLeave50} />
        <Stack.Screen name="ReviewLeave51" component={ReviewLeave51} />
        <Stack.Screen name="LeaveSaved52" component={LeaveSaved52} />
        <Stack.Screen name="LeaveHistory53" component={LeaveHistory53} />
        <Stack.Screen name="LeaveDetail54" component={LeaveDetail54} />
        <Stack.Screen name="Holidays55" component={Holidays55} />
        <Stack.Screen name="MonthlySummary56" component={MonthlySummary56} />

        {/* Section 10: 57-64 */}
        <Stack.Screen name="IncomeReport57" component={IncomeReport57} />
        <Stack.Screen name="IncomeDetail58" component={IncomeDetail58} />
        <Stack.Screen name="Allowances59" component={Allowances59} />
        <Stack.Screen name="AllowanceDetail60" component={AllowanceDetail60} />
        <Stack.Screen name="Deductions61" component={Deductions61} />
        <Stack.Screen name="DeductionDetail62" component={DeductionDetail62} />
        <Stack.Screen name="PaydayEstimate63" component={PaydayEstimate63} />
        <Stack.Screen name="ExportReport64" component={ExportReport64} />

        {/* Section 11: 65-72 */}
        <Stack.Screen name="BhxhProfile65" component={BhxhProfile65} />
        <Stack.Screen name="InputBhxh66" component={InputBhxh66} />
        <Stack.Screen name="CheckBhxhData67" component={CheckBhxhData67} />
        <Stack.Screen name="SavedBhxh68" component={SavedBhxh68} />
        <Stack.Screen name="BhxhHistory69" component={BhxhHistory69} />
        <Stack.Screen name="MyEvidence70" component={MyEvidence70} />
        <Stack.Screen name="EvidenceDetail71" component={EvidenceDetail71} />
        <Stack.Screen name="BhxhReminder72" component={BhxhReminder72} />

        {/* Section 12: 73-80 + Directory */}
        <Stack.Screen name="RequestDossier73" component={RequestDossier73} />
        <Stack.Screen name="DossierDetail74" component={DossierDetail74} />
        <Stack.Screen name="FollowUpReminder75" component={FollowUpReminder75} />
        <Stack.Screen name="BackpayReceived76" component={BackpayReceived76} />
        <Stack.Screen name="SupportCenter77" component={SupportCenter77} />
        <Stack.Screen name="ReconcileGuide78" component={ReconcileGuide78} />
        <Stack.Screen name="DataManagement79" component={DataManagement79} />
        <Stack.Screen name="ExportComplete80" component={ExportComplete80} />
        <Stack.Screen name="ScreenDirectory" component={ScreenDirectory} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
