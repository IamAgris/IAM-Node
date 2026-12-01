export class MaincoreCapabilityClient {
  constructor({ baseUrl, token = null, fetchImpl = fetch }) {
    this.baseUrl = String(baseUrl).replace(/\/$/, "");
    this.token = token;
    this.fetch = fetchImpl;
  }

  async listPublishedCapabilities() {
    const res = await this.fetch(`${this.baseUrl}/api/v1/capabilities/published`, {
      headers: this.token ? { Authorization: `Bearer ${this.token}` } : {},
    });
    if (!res.ok) throw new Error(`capability registry fetch failed: ${res.status}`);
    const body = await res.json();
    if (!body?.boundary?.published_capabilities_only) throw new Error("invalid capability registry boundary");
    return body;
  }
}
