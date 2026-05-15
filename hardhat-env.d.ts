import type { HardhatRuntimeEnvironment } from "hardhat/types";
import type * as Viem from "@nomicfoundation/hardhat-viem";

declare module "hardhat/types" {
  interface HardhatRuntimeEnvironment {
    viem: typeof Viem;
  }
}
