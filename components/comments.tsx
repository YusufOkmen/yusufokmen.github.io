"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Content } from "../content/types";
import { site } from "../content/site";

// Comments live in Cloud Firestore and are read and written straight from the browser.
// What visitors may write is enforced by firestore.rules, not by this form.
type Item = { id: string; name: string; text: string; at: string };
type Row = {
  document?: {
    name: string;
    fields: { name: { stringValue: string }; text: { stringValue: string }; createdAt: { timestampValue: string } };
  };
};
type ErrorKey = keyof Content["work"]["comments"]["errors"];

const DOCS = `projects/${site.commentsProject}/databases/(default)/documents`;
const API = `https://firestore.googleapis.com/v1/${DOCS}`;
const LINK = /https?:\/\/|www\./i;
const FIRST = 4;
const WAIT_MS = 30_000;

async function post(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

async function load(thread: string): Promise<Item[]> {
  const rows: Row[] = await post(`${API}/projects/${thread}:runQuery`, {
    structuredQuery: {
      from: [{ collectionId: "comments" }],
      orderBy: [{ field: { fieldPath: "createdAt" }, direction: "DESCENDING" }],
      limit: 50,
    },
  });
  return rows.flatMap(({ document: d }) =>
    d
      ? [{ id: d.name, name: d.fields.name.stringValue, text: d.fields.text.stringValue, at: d.fields.createdAt.timestampValue }]
      : [],
  );
}

async function save(thread: string, name: string, text: string): Promise<Item> {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
  const doc = `${DOCS}/projects/${thread}/comments/${id}`;
  const res: { commitTime: string } = await post(`${API}:commit`, {
    writes: [
      {
        update: { name: doc, fields: { name: { stringValue: name }, text: { stringValue: text } } },
        updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
        currentDocument: { exists: false },
      },
    ],
  });
  return { id: doc, name, text, at: res.commitTime };
}

type Props = { k: Content["work"]["comments"]; thread: string; locale: string };

export function Comments(props: Props) {
  return site.commentsProject ? <Thread {...props} /> : null;
}

function Thread({ k, thread, locale }: Props) {
  const uid = useId();
  const root = useRef<HTMLElement>(null);
  const last = useRef(0);
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [all, setAll] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);

  // Load only when the visitor gets close to the section.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        load(thread).then(
          (list) => setItems((mine) => [...(mine ?? []).filter((m) => !list.some((l) => l.id === m.id)), ...list]),
          () => setFailed(true),
        );
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [thread]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const text = String(data.get("text")).trim();
    setSent(false);
    if (data.get("website")) return; // hidden field that only bots fill in
    if (!name || !text) return setError("empty");
    if (LINK.test(name) || LINK.test(text)) return setError("link");
    if (last.current && Date.now() - last.current < WAIT_MS) return setError("wait");
    setError(null);
    setBusy(true);
    try {
      const item = await save(thread, name, text);
      last.current = Date.now();
      setItems((list) => [item, ...(list ?? [])]);
      setFailed(false);
      setSent(true);
      form.reset();
    } catch {
      setError("send");
    } finally {
      setBusy(false);
    }
  };

  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
  const shown = all ? items : items?.slice(0, FIRST);

  return (
    <section ref={root} className="comments" aria-labelledby={`${uid}title`}>
      <div className="cm-side">
        <h4 id={`${uid}title`}>{k.title}</h4>
        <p>{k.text}</p>
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor={`${uid}name`}>{k.name}</label>
          <input id={`${uid}name`} name="name" maxLength={60} autoComplete="name" required />
          <label htmlFor={`${uid}text`}>{k.message}</label>
          <textarea id={`${uid}text`} name="text" maxLength={800} rows={4} required aria-describedby={`${uid}note`} />
          <input className="cm-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <p className="cm-note" id={`${uid}note`}>
            {k.note}
          </p>
          <button type="submit" className="btn btn-primary" aria-disabled={busy}>
            {busy ? k.sending : k.send}
          </button>
          <p className="cm-status" role="status" data-error={error ? true : undefined}>
            {error ? k.errors[error] : sent ? k.sent : ""}
          </p>
        </form>
      </div>

      <div className="cm-list">
        {shown?.length ? (
          <ul>
            {shown.map((c) => (
              <li key={c.id}>
                <p className="cm-head">
                  <b>{c.name}</b>
                  <time dateTime={c.at}>{date.format(new Date(c.at))}</time>
                </p>
                <p className="cm-text">{c.text}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="cm-empty">{failed ? k.errors.load : items ? k.empty : k.loading}</p>
        )}
        {!all && items && items.length > FIRST && (
          <button type="button" className="chip-btn" onClick={() => setAll(true)}>
            {k.more} ({items.length})
          </button>
        )}
      </div>
    </section>
  );
}
