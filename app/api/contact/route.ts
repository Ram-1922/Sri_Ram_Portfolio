import net from "node:net";
import tls from "node:tls";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type SmtpReply = { code: number; text: string };

class SmtpClient {
  private socket: net.Socket | tls.TLSSocket;
  private buffer = "";
  private queuedLines: string[] = [];
  private waiter: {
    resolve: (reply: SmtpReply) => void;
    reject: (err: Error) => void;
    collected: string[];
  } | null = null;
  private closedError: Error | null = null;

  constructor(socket: net.Socket | tls.TLSSocket) {
    this.socket = socket;
    this.attachListeners(socket);
  }

  private attachListeners(sock: net.Socket | tls.TLSSocket) {
    sock.setTimeout(15000);
    sock.on("data", this.onData);
    sock.on("error", this.onError);
    sock.on("timeout", this.onTimeout);
    sock.on("close", this.onClose);
  }

  private detachListeners(sock: net.Socket | tls.TLSSocket) {
    sock.off("data", this.onData);
    sock.off("error", this.onError);
    sock.off("timeout", this.onTimeout);
    sock.off("close", this.onClose);
  }

  private onData = (chunk: Buffer | string) => {
    this.buffer += chunk.toString("utf8");
    const parts = this.buffer.split(/\r?\n/);
    this.buffer = parts.pop() ?? "";
    for (const line of parts) {
      if (line.length > 0) this.processLine(line);
    }
  };

  private onError = (err: Error) => {
    this.fail(err);
  };

  private onTimeout = () => {
    this.fail(new Error("SMTP connection timed out"));
  };

  private onClose = () => {
    this.fail(new Error("SMTP connection closed unexpectedly"));
  };

  private fail(err: Error) {
    this.closedError = err;
    if (this.waiter) {
      const w = this.waiter;
      this.waiter = null;
      w.reject(err);
    }
  }

  private processLine(line: string) {
    if (!this.waiter) {
      this.queuedLines.push(line);
      return;
    }
    this.waiter.collected.push(line);
    if (/^\d{3}(?: |$)/.test(line)) {
      const w = this.waiter;
      this.waiter = null;
      w.resolve({
        code: Number(line.slice(0, 3)),
        text: w.collected.join("\n"),
      });
    }
  }

  readReply(): Promise<SmtpReply> {
    if (this.closedError) return Promise.reject(this.closedError);

    if (this.queuedLines.length > 0) {
      const collected: string[] = [];
      while (this.queuedLines.length > 0) {
        const line = this.queuedLines.shift()!;
        collected.push(line);
        if (/^\d{3}(?: |$)/.test(line)) {
          return Promise.resolve({
            code: Number(line.slice(0, 3)),
            text: collected.join("\n"),
          });
        }
      }
      return new Promise((resolve, reject) => {
        this.waiter = { resolve, reject, collected };
      });
    }

    return new Promise((resolve, reject) => {
      this.waiter = { resolve, reject, collected: [] };
    });
  }

  async command(cmd: string, expectedCodes: number[]): Promise<SmtpReply> {
    this.socket.write(`${cmd}\r\n`, "utf8");
    const reply = await this.readReply();
    if (!expectedCodes.includes(reply.code)) {
      throw new Error(`SMTP error (${reply.code}): ${reply.text}`);
    }
    return reply;
  }

  async sendRawData(payload: string): Promise<void> {
    this.socket.write(`${payload}\r\n.\r\n`, "utf8");
    const reply = await this.readReply();
    if (reply.code !== 250) {
      throw new Error(`SMTP data rejected (${reply.code}): ${reply.text}`);
    }
  }

  upgradeTls(host: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const prev = this.socket;
      this.detachListeners(prev);
      const onErr = (err: Error) => reject(err);
      let secureSock: tls.TLSSocket;
      secureSock = tls.connect(
        {
          socket: prev,
          host,
          servername: host,
        },
        () => {
          secureSock.off("error", onErr);
          this.socket = secureSock;
          this.attachListeners(secureSock);
          resolve();
        }
      );
      secureSock.once("error", onErr);
    });
  }

  close() {
    try {
      this.detachListeners(this.socket);
      this.socket.end();
      this.socket.destroy();
    } catch {
      // ignore cleanup errors
    }
  }
}

function connectSocket(host: string, port: number, secure: boolean): Promise<net.Socket | tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const onErr = (err: Error) => reject(err);
    let sock: net.Socket | tls.TLSSocket;
    sock = secure
      ? tls.connect({ host, port, servername: host }, () => {
          sock.off("error", onErr);
          resolve(sock);
        })
      : net.connect({ host, port }, () => {
          sock.off("error", onErr);
          resolve(sock);
        });
    sock.once("error", onErr);
  });
}

function encodeUtf8Subject(subject: string): string {
  return `=?UTF-8?B?${Buffer.from(subject, "utf8").toString("base64")}?=`;
}

function dotStuff(text: string): string {
  return text
    .replace(/\r?\n/g, "\r\n")
    .split("\r\n")
    .map((line) => (line.startsWith(".") ? `.${line}` : line))
    .join("\r\n");
}

async function sendSmtpMail({
  host,
  port,
  secure,
  user,
  pass,
  fromEmail,
  to,
  replyToName,
  replyToEmail,
  subject,
  textBody,
}: {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromEmail: string;
  to: string;
  replyToName: string;
  replyToEmail: string;
  subject: string;
  textBody: string;
}) {
  const rawSocket = await connectSocket(host, port, secure);
  const client = new SmtpClient(rawSocket);

  try {
    const greeting = await client.readReply();
    if (greeting.code !== 220) {
      throw new Error(`Unexpected SMTP greeting (${greeting.code}): ${greeting.text}`);
    }

    await client.command("EHLO portfolio.local", [250]);

    if (!secure) {
      await client.command("STARTTLS", [220]);
      await client.upgradeTls(host);
      await client.command("EHLO portfolio.local", [250]);
    }

    await client.command("AUTH LOGIN", [334]);
    await client.command(Buffer.from(user, "utf8").toString("base64"), [334]);
    await client.command(Buffer.from(pass, "utf8").toString("base64"), [235]);

    await client.command(`MAIL FROM:<${user}>`, [250]);
    await client.command(`RCPT TO:<${to}>`, [250, 251]);
    await client.command("DATA", [354]);

    const safeName = replyToName.replace(/[\r\n"]+/g, " ").trim();
    const safeReplyEmail = replyToEmail.replace(/[\r\n<>]+/g, "").trim();

    const headers = [
      `From: "${safeName}" <${fromEmail}>`,
      `To: <${to}>`,
      `Reply-To: "${safeName}" <${safeReplyEmail}>`,
      `Subject: ${encodeUtf8Subject(subject)}`,
      `Date: ${new Date().toUTCString()}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
    ].join("\r\n");

    const fullPayload = `${headers}\r\n\r\n${dotStuff(textBody)}`;
    await client.sendRawData(fullPayload);

    await client.command("QUIT", [221]).catch(() => undefined);
  } finally {
    client.close();
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      message?: string;
      location?: string;
    };

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const location = body.location?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
    const user = process.env.SMTP_USER || "srirammurugan1906@gmail.com";
    const fromEmail = (process.env.SMTP_FROM || user).trim();
    const rawPass = (process.env.SMTP_PASS || "").trim();
    const pass = host.includes("gmail") ? rawPass.replace(/\s+/g, "") : rawPass;
    const to = process.env.CONTACT_TO_EMAIL || "srirammurugan1906@gmail.com";

    if (!pass) {
      return NextResponse.json(
        {
          error:
            "SMTP_PASS is not configured. Add SMTP_USER and SMTP_PASS (Gmail App Password) in .env.local.",
        },
        { status: 500 }
      );
    }

    const textBody = [
      "Hey Sri,",
      "",
      "Someone wants to connect with you from your portfolio!",
      "",
      `Name     : ${name}`,
      `Email    : ${email}`,
      `Phone    : ${phone || "Not provided"}`,
      `Location : ${location || "Not detected"}`,
      "",
      "Message  :",
      message,
    ].join("\n");

    await sendSmtpMail({
      host,
      port,
      secure,
      user,
      pass,
      fromEmail,
      to,
      replyToName: name,
      replyToEmail: email,
      subject: `${name} — Wants to connect from Portfolio`,
      textBody,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to send email via SMTP.";
    console.error("[/api/contact] SMTP error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
