import { Redirect, useRootNavigationState, useSegments } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'

export default function Index() {
  const [isLogin, setIsLogin] = useState(null)
  const navState = useRootNavigationState()
  const segments = useSegments()

  useEffect(() => {
    const checkLogin = async () => {
      const value = await AsyncStorage.getItem('isLogin')
      setIsLogin(value === 'true')
    }
    checkLogin()
  }, [])

  if (!navState?.key || isLogin === null) return null

  const isInsideApp = segments[0] === '(tabs)'

  // ❌ Not logged
  if (!isLogin) {
    return <Redirect href="/login" />
  }

  // ✅ ONLY redirect if NOT already inside app
  if (isLogin && !isInsideApp) {
    return <Redirect href="/tabs/home" />
  }

  // ✅ DO NOTHING (this fixes your issue)
  return null
}