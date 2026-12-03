import React, { useState } from "react";
import HomeScreen from "./screens/HomeScreen";
import AddAccessModal from "./screens/AddAccessModal";
import ListingMenuSheet from "./screens/ListingMenuSheet";
import ListingSettingsScreen from "./screens/ListingSettingsScreen";
import { BottomTabId } from "./components/BottomNav";

type Screen = "home" | "listing-settings";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [bottomTab, setBottomTab] = useState<BottomTabId>("home");

  // Overlay state
  const [addAccessListingId, setAddAccessListingId] = useState<string | null>(null);
  const [menuListingId, setMenuListingId] = useState<string | null>(null);

  return (
    <div className="w-full h-full bg-white relative overflow-hidden">
      {/* ── SCREENS ───────────────────────────────── */}
      {screen === "home" && (
        <HomeScreen
          bottomTab={bottomTab}
          onBottomTab={setBottomTab}
          onAddAccess={(id) => setAddAccessListingId(id)}
          onListingMenu={(id) => setMenuListingId(id)}
        />
      )}

      {screen === "listing-settings" && (
        <ListingSettingsScreen onBack={() => setScreen("home")} />
      )}

      {/* ── OVERLAYS ──────────────────────────────── */}
      {addAccessListingId !== null && (
        <AddAccessModal
          onClose={() => setAddAccessListingId(null)}
          onSave={() => setAddAccessListingId(null)}
        />
      )}

      {menuListingId !== null && (
        <ListingMenuSheet
          listingId={menuListingId}
          onClose={() => setMenuListingId(null)}
          onListingSettings={() => {
            setMenuListingId(null);
            setScreen("listing-settings");
          }}
        />
      )}
    </div>
  );
}
