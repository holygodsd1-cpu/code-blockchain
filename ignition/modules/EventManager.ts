import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("EventManagerModule", (m) => {
  const eventManager = m.contract("EventManager");
  return { eventManager };
});
