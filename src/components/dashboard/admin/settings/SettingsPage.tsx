"use client";

import { useState } from "react";
import { PillTabs } from "../PillTabs";
import { AccountTab } from "./AccountTab";
import { PasswordTab } from "./PasswordTab";
import { EmailProvidersTab } from "./EmailProvidersTab";

type Tab = "account" | "password" | "email-providers";

const TABS: { key: Tab; label: string }[] = [
  { key: "account", label: "Account" },
  { key: "password", label: "Password Settings" },
  { key: "email-providers", label: "Email Providers" },
];

export function SettingsPage({ initialTab = "account" }: { initialTab?: Tab }) {
  const [tab, setTab] = useState(initialTab);

  return (
    <div className="flex flex-col gap-6">
      <p className="text-xl font-bold text-zinc-900">Account Settings</p>
      <div>
        <PillTabs tabs={TABS} value={tab} onChange={setTab} />
      </div>
      {tab === "account" ? <AccountTab /> : tab === "password" ? <PasswordTab /> : <EmailProvidersTab />}
    </div>
  );
}
