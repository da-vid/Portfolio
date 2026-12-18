import { manifest } from "../../../lib/feed";

export const GET = () => Response.json(manifest);
