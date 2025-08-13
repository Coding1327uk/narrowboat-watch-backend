import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

try {
  admin.initializeApp();
} catch (e) {
  // no-op if already initialized
}

export const status = functions.https.onRequest(async (req, res) => {
  res.json({ ok: true, name: "narrowboat-watch-backend", ts: new Date().toISOString() });
});

// Placeholders - to be implemented
export const alertsDraft = functions.https.onRequest(async (req, res) => {
  res.json({ message: "Alerts module placeholder" });
});

export const telemetryDraft = functions.https.onRequest(async (req, res) => {
  res.json({ message: "Telemetry module placeholder" });
});
