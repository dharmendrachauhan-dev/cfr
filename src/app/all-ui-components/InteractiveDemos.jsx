"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Select,
  Toggle,
} from "@/components/ui";

const INITIAL_MODULES = [
  {
    id: "billing",
    label: "Billing & invoicing",
    description: "Automated monthly statements and receipts.",
    checked: true,
  },
  {
    id: "reports",
    label: "Analytics reports",
    description: "Weekly KPI digests sent to team leads.",
    checked: true,
  },
  {
    id: "audit",
    label: "Audit trail",
    description: "Track configuration and permission updates.",
    checked: false,
  },
];

export function ButtonStateDemo() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" loading={loading} onClick={handleClick}>
        {loading ? "Saving..." : "Test Loading State"}
      </Button>
      <Button variant="accent" disabled>
        Disabled Accent
      </Button>
      <Button variant="secondary" disabled>
        Disabled Secondary
      </Button>
    </div>
  );
}

export function SelectionControlsDemo() {
  const [modules, setModules] = useState(INITIAL_MODULES);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const checkedCount = modules.filter((m) => m.checked).length;
  const allChecked = checkedCount === modules.length;
  const someChecked = checkedCount > 0 && !allChecked;

  const toggleAll = (e) => {
    const next = e.target.checked;
    setModules((prev) => prev.map((m) => ({ ...m, checked: next })));
  };

  const toggleModule = (id) => {
    setModules((prev) =>
      prev.map((m) => (m.id === id ? { ...m, checked: !m.checked } : m))
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card variant="default" className="min-w-0">
        <CardHeader>
          <CardTitle>Checkboxes</CardTitle>
          <CardDescription>
            Supports checked, unchecked, indeterminate, and disabled states.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-primary-200/70">
          <div className="pb-2">
            <Checkbox
              label="Select all modules"
              description={`${checkedCount} of ${modules.length} enabled`}
              checked={allChecked}
              indeterminate={someChecked}
              onChange={toggleAll}
            />
          </div>
          <div className="flex flex-col gap-1 pt-2 pl-2 sm:pl-4">
            {modules.map((mod) => (
              <Checkbox
                key={mod.id}
                label={mod.label}
                description={mod.description}
                checked={mod.checked}
                onChange={() => toggleModule(mod.id)}
              />
            ))}
            <Checkbox
              label="Legacy archive (disabled)"
              description="Unavailable in this workspace."
              checked={false}
              disabled
              onChange={() => {}}
            />
          </div>
        </CardContent>
      </Card>

      <Card variant="default" className="min-w-0">
        <CardHeader>
          <CardTitle>Toggles / Switches</CardTitle>
          <CardDescription>
            Accessible keyboard-friendly switches using role=&quot;switch&quot;.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-primary-200/70">
          <Toggle
            label="Email alerts"
            description="Instant notification for critical updates."
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
          />
          <Toggle
            label="Weekly digest"
            description="Summary of activity delivered every Monday."
            checked={weeklyDigest}
            onChange={(e) => setWeeklyDigest(e.target.checked)}
          />
          <Toggle
            label="Maintenance mode"
            description="Temporarily pause incoming requests."
            checked={maintenanceMode}
            onChange={(e) => setMaintenanceMode(e.target.checked)}
          />
          <Toggle
            label="Locked system flag"
            description="Managed at organization level."
            checked
            disabled
            onChange={() => {}}
          />
        </CardContent>
      </Card>
    </div>
  );
}

export function DismissibleAlertDemo() {
  const [alertKey, setAlertKey] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-primary-300 bg-primary-50 p-4">
        <span className="text-sm text-primary-900">
          Dismissible alert hidden.
        </span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setAlertKey((k) => k + 1);
            setDismissed(false);
          }}
        >
          Show alert again
        </Button>
      </div>
    );
  }

  return (
    <Alert
      key={alertKey}
      variant="brand"
      title="Dismissible brand notification"
      dismissible
      onDismiss={() => setDismissed(true)}
    >
      Click the close icon to hide this notice. All alerts stretch cleanly to
      their container width without overflowing on small screens.
    </Alert>
  );
}

export function SampleFormDemo() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Card variant="surface" className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Sample Project Request</CardTitle>
        <CardDescription>
          Combined form preview showing proper widths and wrapping across inputs,
          select, checkbox, toggle, and actions.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <CardContent className="flex flex-col gap-5">
          {submitted && (
            <Alert
              variant="info"
              title="Preview submitted"
              dismissible
              onDismiss={() => setSubmitted(false)}
            >
              This is a UI preview — no backend request was sent.
            </Alert>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Full name"
              placeholder="Aarav Sharma"
              required
            />
            <Input
              label="Work email"
              type="email"
              placeholder="aarav@cfrsolution.com"
              required
            />
          </div>
          <Select
            label="Service category"
            defaultValue="web"
            options={[
              { value: "web", label: "Web application development" },
              { value: "design", label: "Design system & UI library" },
              { value: "consulting", label: "Technical consulting" },
            ]}
          />
          <Toggle
            label="Mark as priority inquiry"
            description="Highlights this request for faster follow-up."
            defaultChecked
          />
          <Checkbox
            label="I agree to be contacted regarding this inquiry"
            required
          />
        </CardContent>
        <CardFooter className="justify-end border-t border-primary-300/70 pt-4">
          <Button
            type="reset"
            variant="ghost"
            onClick={() => setSubmitted(false)}
          >
            Reset
          </Button>
          <Button type="submit" variant="accent">
            Submit Request
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
