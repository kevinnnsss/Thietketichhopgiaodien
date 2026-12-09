import React, { useEffect } from 'react';
import { NavigationContainer, NavigationState } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { RootStackParamList } from '../types/navigation';
import { Colors } from '../theme/tokens';
import { FairWorkTabBar } from '../components/Primitives';
import { useAppState } from '../context/AppStateContext';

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
import {
  Profile81,
  EditProfile82,
  JobInfo83,
  PayCycle84,
  SalaryConfigSaved85,
  ReminderSettings86,
  ClockInReminder87,
  ClockOutReminder88,
  PaydayReminder89,
  BhxhCheckReminder90,
} from '../screens/PersonalizationReminderScreens';
import {
  PersonalSearch91,
  SearchFilter92,
  SearchResults93,
  WorkRecordDetail94,
  SalaryRecordDetail95,
  BackupData96,
  SelectBackupData97,
  PreviewBackup98,
  RestoreData99,
  RestoreComplete100,
} from '../screens/SearchBackupScreens';

type TabParamList = {
  HomeTab: undefined;
  CalendarTab: undefined;
  PayslipsTab: undefined;
  BhxhTab: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const CustomTabBar: React.FC<
  BottomTabBarProps & { rootNavigation: NativeStackScreenProps<RootStackParamList, 'MainTabs'>['navigation'] }
> = ({ state, navigation, rootNavigation }) => {
  const { shiftActionState, setShiftActionState, setEndOtModalVisible, showToast } = useAppState();
  const activeRoute = state.routes[state.index]?.name as keyof TabParamList;

  const handleCenterPress = () => {
    if (shiftActionState === 'not_started') {
      setShiftActionState('working');
      showToast('Đã chấm vào ca lúc 07:30');
    } else if (shiftActionState === 'working') {
      setShiftActionState('overtime');
      showToast('Đã hết ca chính · Bắt đầu tính tăng ca');
    } else if (shiftActionState === 'overtime') {
      navigation.navigate('HomeTab');
      setEndOtModalVisible(true);
    } else {
      rootNavigation.navigate('LogHours11', { dateKey: '2026-11-21' });
    }
  };

  return (
    <FairWorkTabBar
      active={activeRoute || 'HomeTab'}
      onSelect={(tab) => navigation.navigate(tab)}
      shiftState={shiftActionState}
      onCenterPress={handleCenterPress}
    />
  );
};

const MainTabs: React.FC<NativeStackScreenProps<RootStackParamList, 'MainTabs'>> = ({
  route,
  navigation,
}) => {
  const initialTab = route.params?.initialTab || 'HomeTab';

  useEffect(() => {
    if (route.params?.initialTab) {
      (navigation as unknown as { navigate: (name: string) => void }).navigate(route.params.initialTab);
    }
  }, [route.params?.initialTab, navigation]);

  return (
    <Tab.Navigator
      initialRouteName={initialTab}
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} rootNavigation={navigation} />}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen10} />
      <Tab.Screen name="CalendarTab" component={CalendarScreen13} />
      <Tab.Screen name="PayslipsTab" component={PayslipList17} />
      <Tab.Screen name="BhxhTab" component={BhxhScreen28} />
    </Tab.Navigator>
  );
};

function getActiveRouteName(state?: NavigationState): string | undefined {
  if (!state) return undefined;
  const route = state.routes[state.index];
  if (route.state) {
    return getActiveRouteName(route.state as NavigationState);
  }
  return route.name;
}

export const AppNavigator: React.FC<{ onRouteChange?: (name: string) => void }> = ({
  onRouteChange,
}) => {
  return (
    <NavigationContainer
      onStateChange={(state) => {
        const name = getActiveRouteName(state);
        if (name && onRouteChange) onRouteChange(name);
      }}
    >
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
        <Stack.Screen name="LogHours11" component={LogHours11} options={{ presentation: 'modal' }} />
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

        {/* Section 12: 73-80 */}
        <Stack.Screen name="RequestDossier73" component={RequestDossier73} />
        <Stack.Screen name="DossierDetail74" component={DossierDetail74} />
        <Stack.Screen name="FollowUpReminder75" component={FollowUpReminder75} />
        <Stack.Screen name="BackpayReceived76" component={BackpayReceived76} />
        <Stack.Screen name="SupportCenter77" component={SupportCenter77} />
        <Stack.Screen name="ReconcileGuide78" component={ReconcileGuide78} />
        <Stack.Screen name="DataManagement79" component={DataManagement79} />
        <Stack.Screen name="ExportComplete80" component={ExportComplete80} />

        {/* Section 13: 81-85 */}
        <Stack.Screen name="Profile81" component={Profile81} />
        <Stack.Screen name="EditProfile82" component={EditProfile82} />
        <Stack.Screen name="JobInfo83" component={JobInfo83} />
        <Stack.Screen name="PayCycle84" component={PayCycle84} />
        <Stack.Screen name="SalaryConfigSaved85" component={SalaryConfigSaved85} />

        {/* Section 14: 86-90 */}
        <Stack.Screen name="ReminderSettings86" component={ReminderSettings86} />
        <Stack.Screen name="ClockInReminder87" component={ClockInReminder87} />
        <Stack.Screen name="ClockOutReminder88" component={ClockOutReminder88} />
        <Stack.Screen name="PaydayReminder89" component={PaydayReminder89} />
        <Stack.Screen name="BhxhCheckReminder90" component={BhxhCheckReminder90} />

        {/* Section 15: 91-95 */}
        <Stack.Screen name="PersonalSearch91" component={PersonalSearch91} />
        <Stack.Screen name="SearchFilter92" component={SearchFilter92} />
        <Stack.Screen name="SearchResults93" component={SearchResults93} />
        <Stack.Screen name="WorkRecordDetail94" component={WorkRecordDetail94} />
        <Stack.Screen name="SalaryRecordDetail95" component={SalaryRecordDetail95} />

        {/* Section 16: 96-100 */}
        <Stack.Screen name="BackupData96" component={BackupData96} />
        <Stack.Screen name="SelectBackupData97" component={SelectBackupData97} />
        <Stack.Screen name="PreviewBackup98" component={PreviewBackup98} />
        <Stack.Screen name="RestoreData99" component={RestoreData99} />
        <Stack.Screen name="RestoreComplete100" component={RestoreComplete100} />

        {/* Directory */}
        <Stack.Screen name="ScreenDirectory" component={ScreenDirectory} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
