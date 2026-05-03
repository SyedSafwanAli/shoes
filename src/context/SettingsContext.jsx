import { createContext, useContext, useEffect, useState } from "react";
import { getSettings } from "../services/api";

const DEFAULTS = {
  announcement_bar:   "Complimentary Delivery on Orders Over PKR 5,000 · JazzCash · EasyPaisa · COD Available",
  whatsapp_number:    "923001234567",
  phone:              "+92 300 1234567",
  email:              "info@solestep.pk",
  address:            "Gulshan-e-Iqbal, Karachi, Pakistan",
  jazzcash_account:   "0300-1234567",
  jazzcash_name:      "SoleStep Pakistan",
  easypaisa_account:  "0314-7654321",
  easypaisa_name:     "SoleStep Pakistan",
  bank_name:          "HBL – Habib Bank Limited",
  bank_account:       "0123456789012345",
  bank_iban:          "PK36HABB0000000000123456",
  bank_title:         "SoleStep Pakistan",
};

const SettingsContext = createContext(DEFAULTS);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS);

  useEffect(() => {
    getSettings()
      .then((s) => setSettings({ ...DEFAULTS, ...s }))
      .catch(() => {}); // silently fall back to defaults
  }, []);

  return (
    <SettingsContext.Provider value={settings}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
