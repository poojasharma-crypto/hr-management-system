import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="tabs" />
      <Stack.Screen name="salary" />
      <Stack.Screen name="support" />
      <Stack.Screen name="my-profile" />
      <Stack.Screen name="announcements" />
       <Stack.Screen name="password" />
         <Stack.Screen name="CheckIn" />
           <Stack.Screen name="edit-profile" />
             <Stack.Screen name="bank-details" />
               <Stack.Screen name="add-bank-details" />
                <Stack.Screen name="ApplyLeave" />
    </Stack>
  )
}