import type { StallExtension } from "@use-stall/types";
import { LOOK_UP } from "./look-up";

const app: StallExtension = {
  pages: [
    {
      index: false,
      id: "view-customer",
      ui: "view_customer",
    },
    {
      index: false,
      id: "new-customer",
      ui: "manage_customer",
    },
  ],
  lookup: LOOK_UP,
  handlers: {},
};

export default app;
