import { feed } from "../../../lib/feed";

export const GET = () => Response.json(feed);
