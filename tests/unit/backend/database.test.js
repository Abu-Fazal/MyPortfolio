import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  connectDatabase,
  disconnectDatabase,
  getDatabaseStatus,
  resetDatabaseCache
} from "../../../backend/src/app/database/connection.js";
import { AppError } from "../../../backend/src/app/errors/AppError.js";

describe("Serverless Mongoose Connection Caching Tests", () => {
  beforeEach(() => {
    resetDatabaseCache();
  });

  test("Rejects connection when MongoDB URI is missing", async () => {
    await assert.rejects(
      () => connectDatabase(""),
      (err) => {
        assert.ok(err instanceof AppError);
        assert.strictEqual(err.statusCode, 500);
        assert.strictEqual(err.code, "DATABASE_ERROR");
        return true;
      }
    );
  });

  test("Caches Mongoose connection across warm serverless invocations", async () => {
    let connectCalls = 0;
    let bufferCommandsSetting = null;
    const fakeConn = { connection: { readyState: 1 } };

    const connector = {
      connection: { readyState: 0 },
      set(key, value) {
        if (key === "bufferCommands") {
          bufferCommandsSetting = value;
        }
      },
      async connect(_uri, opts) {
        connectCalls += 1;
        assert.strictEqual(opts.bufferCommands, false);
        assert.ok(opts.maxPoolSize >= 1);
        connector.connection.readyState = 1;
        return fakeConn;
      }
    };

    const first = await connectDatabase("mongodb://localhost:27017/testdb", { connector });
    const second = await connectDatabase("mongodb://localhost:27017/testdb", { connector });

    assert.strictEqual(first, fakeConn);
    assert.strictEqual(second, fakeConn);
    assert.strictEqual(connectCalls, 1);
    assert.strictEqual(bufferCommandsSetting, false);
  });

  test("Deduplicates concurrent cold-start connection attempts", async () => {
    let connectCalls = 0;
    const fakeConn = { connection: { readyState: 1 } };

    const connector = {
      connection: { readyState: 2 },
      set() {},
      async connect() {
        connectCalls += 1;
        await new Promise((resolve) => setTimeout(resolve, 15));
        connector.connection.readyState = 1;
        return fakeConn;
      }
    };

    const [a, b, c] = await Promise.all([
      connectDatabase("mongodb://localhost:27017/testdb", { connector }),
      connectDatabase("mongodb://localhost:27017/testdb", { connector }),
      connectDatabase("mongodb://localhost:27017/testdb", { connector })
    ]);

    assert.strictEqual(a, fakeConn);
    assert.strictEqual(b, fakeConn);
    assert.strictEqual(c, fakeConn);
    assert.strictEqual(connectCalls, 1);
  });

  test("Resets cached promise on connection failure so next invocation can recover", async () => {
    let attempts = 0;
    const fakeConn = { connection: { readyState: 1 } };

    const connector = {
      connection: { readyState: 0 },
      set() {},
      async connect() {
        attempts += 1;
        if (attempts === 1) {
          throw new Error("Simulated transient Atlas outage");
        }
        connector.connection.readyState = 1;
        return fakeConn;
      }
    };

    await assert.rejects(
      () => connectDatabase("mongodb://localhost:27017/testdb", { connector }),
      /Simulated transient Atlas outage/
    );

    const recovered = await connectDatabase("mongodb://localhost:27017/testdb", { connector });
    assert.strictEqual(recovered, fakeConn);
    assert.strictEqual(attempts, 2);
  });

  test("Reconnects when a previously cached connection has disconnected", async () => {
    let connectCalls = 0;
    const fakeConn = { connection: { readyState: 1 } };

    const connector = {
      connection: { readyState: 0 },
      set() {},
      async connect() {
        connectCalls += 1;
        connector.connection.readyState = 1;
        return fakeConn;
      }
    };

    await connectDatabase("mongodb://localhost:27017/testdb", { connector });
    connector.connection.readyState = 0;
    await connectDatabase("mongodb://localhost:27017/testdb", { connector });

    assert.strictEqual(connectCalls, 2);
  });

  test("getDatabaseStatus and disconnectDatabase handle readiness and cleanup safely", async () => {
    let disconnected = false;
    const connector = {
      connection: { readyState: 1 },
      async disconnect() {
        disconnected = true;
        connector.connection.readyState = 0;
      }
    };

    assert.deepStrictEqual(getDatabaseStatus(connector), {
      connected: true,
      state: "connected"
    });

    await disconnectDatabase(connector);
    assert.strictEqual(disconnected, true);
    assert.deepStrictEqual(getDatabaseStatus(connector), {
      connected: false,
      state: "disconnected"
    });
  });
});
