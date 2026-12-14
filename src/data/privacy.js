import { PRIVACY_A } from "./privacy-a";
import { PRIVACY_B } from "./privacy-b";
import { PRIVACY_C } from "./privacy-c";
import { PRIVACY_D } from "./privacy-d";
import { PRIVACY_E } from "./privacy-e";

export const PRIVACY = {
  updated: "Last updated: January 01, 2027",
  // E = Children's Privacy, ye Links (D) se pehle aata hai
  body: [...PRIVACY_A, ...PRIVACY_B, ...PRIVACY_C, ...PRIVACY_E, ...PRIVACY_D],
};