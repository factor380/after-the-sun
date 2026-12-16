import { describe, expect, it } from "vitest";
import { drawerPanelClass, drawerTabFromKey } from "@/components/home/drawer-tabs";

describe("drawer tabs", () => {
  it("hides the inactive panel below lg and keeps it visible on desktop", () => {
    expect(drawerPanelClass(true)).toBe("flex");
    expect(drawerPanelClass(false)).toBe("hidden lg:flex");
  });

  it("moves to the next tab with ArrowLeft in RTL and wraps", () => {
    expect(drawerTabFromKey("spots", "ArrowLeft")).toBe("guides");
    expect(drawerTabFromKey("guides", "ArrowLeft")).toBe("spots");
  });

  it("moves to the previous tab with ArrowRight in RTL and wraps", () => {
    expect(drawerTabFromKey("guides", "ArrowRight")).toBe("spots");
    expect(drawerTabFromKey("spots", "ArrowRight")).toBe("guides");
  });

  it("jumps to the ends with Home and End", () => {
    expect(drawerTabFromKey("guides", "Home")).toBe("spots");
    expect(drawerTabFromKey("spots", "End")).toBe("guides");
  });

  it("leaves Enter and Space to the tab button", () => {
    expect(drawerTabFromKey("spots", "Enter")).toBeNull();
    expect(drawerTabFromKey("guides", " ")).toBeNull();
    expect(drawerTabFromKey("spots", "Tab")).toBeNull();
  });
});
