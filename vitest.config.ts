// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
import { defineConfig } from "vitest/config";

// The release's own scripts have tests as well, and those run with `npm run release:check`.
export default defineConfig({ test: { include: ["test/**/*.test.ts"] } });
