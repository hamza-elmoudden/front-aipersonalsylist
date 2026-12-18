import { useSyncExternalStore } from 'react'
import { Link, Navigate, NavLink, Outlet, Route, Routes } from 'react-router'
import { getTokens, setTokens, subscribeTokens } from './api/client'
import { LanguageSelect } from './components/LanguageSelect'
import { t, useLanguage } from './i18n'
import { AddItemPage } from './pages/AddItem'
import { AuthPage } from './pages/Auth'
import { GeneratePage } from './pages/Generate'
import { ItemDetailPage } from './pages/ItemDetail'
import { OutfitDetailPage } from './pages/OutfitDetail'
import { OutfitsPage } from './pages/Outfits'
import { ProfilePage } from './pages/Profile'
import { SubscriptionPage } from './pages/Subscription'
import { WardrobePage } from './pages/Wardrobe'

function Layout() {
  return (
    <>
      <nav>
        <Link to="/" className="brand">AI Stylist</Link>
        <NavLink to="/" end>{t('Wardrobe')}</NavLink>
        <NavLink to="/outfits">{t('Outfits')}</NavLink>
        <NavLink to="/profile">{t('Profile')}</NavLink>
        <NavLink to="/subscription">{t('Plan')}</NavLink>
        <LanguageSelect />
        <button className="secondary" onClick={() => setTokens(null)}>{t('Log out')}</button>
      </nav>
      <main><Outlet /></main>
    </>
  )
}

export default function App() {
  // Keying the routes by language re-renders all text and reloads server data in it.
  const language = useLanguage()
  const loggedIn = useSyncExternalStore(subscribeTokens, () => !!getTokens())

  if (!loggedIn) {
    return (
      <Routes key={language}>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes key={language}>
      <Route element={<Layout />}>
        <Route path="/" element={<WardrobePage />} />
        <Route path="/wardrobe/new" element={<AddItemPage />} />
        <Route path="/wardrobe/:id" element={<ItemDetailPage />} />
        <Route path="/outfits" element={<OutfitsPage />} />
        <Route path="/outfits/generate" element={<GeneratePage />} />
        <Route path="/outfits/:id" element={<OutfitDetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
