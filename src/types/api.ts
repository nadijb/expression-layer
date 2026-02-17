import type { Profile } from "./profile";
import type { Elements } from "./elements";

export interface SessionInitRequest {
  event_id: string;
  source: string;
  name: string;
  payload: {
    user: { id: number };
  };
}

export interface SessionInitResponse {
  status: string;
  data: {
    profile: Profile;
    elements: Elements;
  };
}
