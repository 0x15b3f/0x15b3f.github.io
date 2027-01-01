'use client';

/**
 * The desk scene: a laptop with a real editor on its screen, typing the kind of
 * Laravel model this site is about, and a keyboard deck under it.
 *
 * The code types itself once the scene is in view and restarts when it comes
 * back. Every line keeps its full width while typing, so nothing on the page
 * moves. Decorative (aria-hidden) and still under prefers-reduced-motion, where
 * the finished code shows at once.
 */
import { useEffect, useRef, useState } from 'react';

type KeyCap = { label: string; span?: number; chars?: string };

/** A laptop keyboard: four rows of 15 columns. Only the physical keys matter, the caps stay blank. */
const KEY_ROWS: KeyCap[][] = [
  [
    { label: 'grave', chars: '`~' },
    { label: '1', chars: '1!' },
    { label: '2', chars: '2@' },
    { label: '3', chars: '3#' },
    { label: '4', chars: '4$' },
    { label: '5', chars: '5%' },
    { label: '6', chars: '6^' },
    { label: '7', chars: '7&' },
    { label: '8', chars: '8*' },
    { label: '9', chars: '9(' },
    { label: '0', chars: '0)' },
    { label: 'minus', chars: '-_' },
    { label: 'equal', chars: '=+' },
    { label: 'backspace', span: 2 },
  ],
  [
    { label: 'tab' },
    ...'qwertyuiop'.split('').map((c) => ({ label: c, chars: `${c}${c.toUpperCase()}` })),
    { label: 'lbracket', chars: '[{' },
    { label: 'rbracket', chars: ']}' },
    { label: 'backslash', chars: '\\|' },
    { label: 'enter', chars: '\n' },
  ],
  [
    { label: 'caps', span: 2 },
    ...'asdfghjkl'.split('').map((c) => ({ label: c, chars: `${c}${c.toUpperCase()}` })),
    { label: 'semicolon', chars: ';:' },
    { label: 'quote', chars: `'"` },
    { label: 'enter2', span: 2 },
  ],
  [
    { label: 'shift', span: 2 },
    ...'zxcvbnm'.split('').map((c) => ({ label: c, chars: `${c}${c.toUpperCase()}` })),
    { label: 'comma', chars: ',<' },
    { label: 'period', chars: '.>' },
    { label: 'slash', chars: '/?' },
    { label: 'space', span: 3, chars: ' ' },
  ],
];

/** which physical key produces a given character, so the keyboard can answer the typing */
const KEY_OF: Record<string, string> = {};
for (const row of KEY_ROWS) {
  for (const cap of row) {
    for (const ch of cap.chars ?? '') KEY_OF[ch] = cap.label;
  }
}

const FILES: { name: string; depth?: number; open?: boolean; active?: boolean; dir?: boolean }[] = [
  { name: 'app', dir: true },
  { name: 'Http', depth: 1, dir: true },
  { name: 'Controllers', depth: 2, dir: true },
  { name: 'InvoiceController.php', depth: 3, active: true },
  { name: 'Middleware', depth: 2, dir: true },
  { name: 'EnsureUserIsActive.php', depth: 3 },
  { name: 'Models', depth: 1, dir: true },
  { name: 'Invoice.php', depth: 2 },
  { name: 'routes', dir: true },
  { name: 'api.php', depth: 1, open: true },
  { name: 'database', dir: true },
  { name: 'migrations', depth: 1, dir: true },
  { name: 'create_invoices_table', depth: 2 },
];

const CODE = `<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInvoiceRequest;
use App\Http\Resources\InvoiceResource;
use App\Models\Invoice;
use Illuminate\Http\JsonResponse;

class InvoiceController extends Controller
{
    public function index(): JsonResponse
    {
        $invoices = Invoice::query()
            ->with('customer')
            ->latest('issued_at')
            ->paginate(20);

        return InvoiceResource::collection(
            $invoices,
        );
    }

    public function store(
        StoreInvoiceRequest $request
    ): JsonResponse {
        $invoice = Invoice::create([
            ...$request->validated(),
            'number' => Invoice::nextNumber(),
            'status' => 'unpaid',
        ]);

        return (new InvoiceResource($invoice))
            ->response()
            ->setStatusCode(201);
    }
}`;

const TOKEN = /('(?:[^'\\]|\\.)*'|"[^"]*")|(\/\/[^\n]*|#[^\n]*)|((?<=->|::)\w+)|(\$[A-Za-z_]\w*)|(\b(?:class|public|protected|private|function|return|use|namespace|new|static|const|extends|implements|array|true|false|null)\b)|(\b[A-Z][A-Za-z0-9_]*\b)|(\b\d+\b)/g;

type Tok = { c: string; t: string };

function tokenize(line: string): Tok[] {
  const out: Tok[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ c: '', t: line.slice(last, i) });
    const cls = m[1] ? 's' : m[2] ? 'c' : m[3] ? 'fn' : m[4] ? 'v' : m[5] ? 'k' : m[6] ? 'n' : 'num';
    out.push({ c: cls, t: m[0] });
    last = i + m[0].length;
  }
  if (last < line.length) out.push({ c: '', t: line.slice(last) });
  return out.length ? out : [{ c: '', t: ' ' }];
}

const LINES = CODE.split('\n').map(tokenize);
const TOTAL = CODE.length;

/** The line and column of the character being typed. */
function cut(n: number) {
  let left = n;
  for (let i = 0; i < LINES.length; i += 1) {
    const len = LINES[i].reduce((sum, t) => sum + t.t.length, 0);
    if (left <= len) return { line: i, inLine: left };
    left -= len + 1;
  }
  return { line: LINES.length - 1, inLine: Number.POSITIVE_INFINITY };
}

function TypedLine({ toks, take }: { toks: Tok[]; take: number }) {
  const vis: React.ReactNode[] = [];
  const rest: string[] = [];
  let left = take;
  let key = 0;
  for (const tok of toks) {
    if (left <= 0) {
      rest.push(tok.t);
      continue;
    }
    if (left >= tok.t.length) {
      vis.push(
        <span className={tok.c ? `t-${tok.c}` : undefined} key={key++}>
          {tok.t}
        </span>,
      );
      left -= tok.t.length;
    } else {
      vis.push(
        <span className={tok.c ? `t-${tok.c}` : undefined} key={key++}>
          {tok.t.slice(0, left)}
        </span>,
      );
      rest.push(tok.t.slice(left));
      left = 0;
    }
  }
  return (
    <>
      {vis}
      {rest.length ? <span className="ps-rest">{rest.join('')}</span> : null}
    </>
  );
}

export default function Stage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const codeViewRef = useRef<HTMLDivElement | null>(null);
  const [typed, setTyped] = useState(TOTAL);
  // the key under each character lights as it is typed, then fades out again
  const [presses, setPresses] = useState<{ k: string; t: number }[]>([]);

  useEffect(() => {
    if (typed <= 0 || typed >= TOTAL) {
      setPresses([]);
      return;
    }
    const key = KEY_OF[CODE[typed - 1]];
    if (!key) return;
    const now = performance.now();
    setPresses((prev) => [...prev.filter((p) => now - p.t < 200), { k: key, t: now }]);
  }, [typed]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      setTyped(TOTAL);
      return;
    }

    let frame = 0;
    let start = 0;
    let running = false;

    const step = (now: number) => {
      if (!start) start = now;
      const next = Math.min(TOTAL, Math.floor((now - start) / 7));
      setTyped(next);
      if (next < TOTAL) frame = requestAnimationFrame(step);
      else running = false;
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !running) {
            running = true;
            start = 0;
            setTyped(0);
            frame = requestAnimationFrame(step);
          } else if (!entry.isIntersecting && running) {
            running = false;
            cancelAnimationFrame(frame);
            setTyped(TOTAL);
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const atLine = cut(typed).line;

  // keep the line being typed inside the fixed editor viewport
  useEffect(() => {
    const view = codeViewRef.current;
    if (!view) return;
    const line = view.querySelectorAll('li')[atLine] as HTMLElement | undefined;
    if (!line) return;
    const viewBox = view.getBoundingClientRect();
    const lineBox = line.getBoundingClientRect();
    if (lineBox.bottom > viewBox.bottom) view.scrollTop += lineBox.bottom - viewBox.bottom;
    else if (lineBox.top < viewBox.top) view.scrollTop -= viewBox.top - lineBox.top;
    // land on a whole line so the top row is never half cut
    const lineHeight = lineBox.height || 1;
    view.scrollTop = Math.round(view.scrollTop / lineHeight) * lineHeight;
  }, [typed]);

  const at = cut(typed);
  const done = typed >= TOTAL;
  const clock = performance.now();
  const keyGlow = (label: string) => {
    let newest = -1;
    for (const p of presses) if (p.k === label && p.t > newest) newest = p.t;
    if (newest < 0) return 0;
    const age = clock - newest;
    return age < 200 ? 1 - age / 200 : 0;
  };

  return (
    <div className="wrap">
      <div className="stage" aria-hidden="true" ref={stageRef}>
        <div className="stage-scene">
          <div className="stage-screen">
            <div className="ps" dir="ltr">
              <div className="ps-toolbar">
                <span className="ps-run">▷</span>
                <span className="ps-bug">◈</span>
                <span className="ps-sep" />
                <span className="ps-path">terashop › app › Http › Controllers › InvoiceController.php</span>
                <span className="ps-spacer" />
                <span className="ps-badge">PHP 8.3</span>
              </div>
              <div className="ps-main">
                <div className="ps-project">
                  <p className="ps-panel-head">Project ▾</p>
                  <ul className="ps-tree">
                    {FILES.map((f) => (
                      <li
                        key={`${f.depth}-${f.name}`}
                        className={[f.dir ? 'is-dir' : '', f.active ? 'is-active' : '', f.open ? 'is-open' : '']
                          .join(' ')
                          .trim() || undefined}
                        style={{ paddingInlineStart: `${(f.depth ?? 0) * 7}px` }}
                      >
                        <span className="ps-ico">{f.dir ? '▾' : '·'}</span>
                        {f.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ps-editor">
                  <div className="ps-tabs">
                    <span className="is-active">InvoiceController.php</span>
                    <span>api.php</span>
                  </div>
                  <div className="ps-crumbs">
                    app <b>›</b> Http <b>›</b> Controllers <b>›</b> InvoiceController.php <b>›</b> InvoiceController <b>›</b>{' '}
                    <span className="ps-crumb-fn">{done ? 'store' : 'index'}</span>
                  </div>
                  <div className="ps-view" ref={codeViewRef}>
                  <ol className="ps-code">
                    {LINES.map((toks, i) => (
                      <li key={i}>
                        <TypedLine toks={toks} take={i < at.line ? Number.POSITIVE_INFINITY : i === at.line ? at.inLine : 0} />
                        {i === at.line ? <span className="ps-caret" /> : null}
                      </li>
                    ))}
                  </ol>
                  </div>
                </div>
              </div>
              <div className="ps-status">
                <span className="ps-branch">main</span>
                <span>PHP 8.3</span>
                <span className="ps-right">{done ? 'Ln 35, Col 2' : `Ln ${at.line + 1}, Col ${Math.min(at.inLine + 1, 40)}`}</span>
                <span>UTF-8</span>
                <span>Spaces: 4</span>
              </div>
            </div>
          </div>
          <div className="stage-deck">
            <div className="stage-keys">
              {KEY_ROWS.flatMap((row, r) =>
                row.map((cap, i) => (
                  <span
                    key={`${r}-${i}-${cap.label}`}
                    className={keyGlow(cap.label) > 0 ? 'is-lit' : undefined}
                    style={{
                      ...(cap.span ? { gridColumn: `span ${cap.span}` } : null),
                      ...(keyGlow(cap.label) > 0
                        ? {
                            background: `rgba(63,111,214,${(0.12 + 0.88 * Math.pow(keyGlow(cap.label), 2.5)).toFixed(3)})`,
                            boxShadow: `0 0 9px rgba(63,111,214,${(0.8 * Math.pow(keyGlow(cap.label), 2)).toFixed(3)})`,
                          }
                        : null),
                    }}
                  />
                )),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
