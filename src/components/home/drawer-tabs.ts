export const DRAWER_TABS = ["spots", "guides"] as const;

export type DrawerTab = (typeof DRAWER_TABS)[number];

export const DRAWER_TAB_ID: Record<DrawerTab, string> = {
  spots: "spots-drawer-tab-spots",
  guides: "spots-drawer-tab-guides",
};

export const DRAWER_PANEL_ID: Record<DrawerTab, string> = {
  spots: "spots-drawer-panel-spots",
  guides: "spots-drawer-panel-guides",
};

/**
 * Display class for a tab panel. The inactive panel stays in the DOM and is
 * hidden with CSS below the `lg` breakpoint. At `lg` both panels stay visible,
 * which is the desktop drawer.
 */
export function drawerPanelClass(active: boolean): string {
  return active ? "flex" : "hidden lg:flex";
}

/**
 * Next tab for a horizontal tab list in RTL.
 * ArrowLeft moves forward (toward the left), ArrowRight moves back.
 * Enter and Space are left to the button so they activate the focused tab.
 */
export function drawerTabFromKey(current: DrawerTab, key: string): DrawerTab | null {
  const index = DRAWER_TABS.indexOf(current);

  switch (key) {
    case "ArrowLeft":
      return DRAWER_TABS[(index + 1) % DRAWER_TABS.length];
    case "ArrowRight":
      return DRAWER_TABS[(index - 1 + DRAWER_TABS.length) % DRAWER_TABS.length];
    case "Home":
      return DRAWER_TABS[0];
    case "End":
      return DRAWER_TABS[DRAWER_TABS.length - 1];
    default:
      return null;
  }
}
