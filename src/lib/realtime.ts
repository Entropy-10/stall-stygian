import { Realtime } from "@upstash/realtime"
import type { InferRealtimeEvents } from "@upstash/realtime"

import { redis } from "./redis"

const schema = {}

export const realtime = new Realtime({ schema, redis })
export type RealtimeEvents = InferRealtimeEvents<typeof realtime>
